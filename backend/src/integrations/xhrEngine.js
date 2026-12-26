import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { upsertJobByXhrId } from '../storage/jobStore.js';
import {
  getApplicationById,
  listApplications,
  updateApplicationSync,
} from '../storage/applicationStore.js';

const MAX_SYNC_ATTEMPTS = 5;
const MAX_CONCURRENT_SYNCS = 5;

const syncQueue = [];
const queuedIds = new Set();
let activeSyncs = 0;

function drainSyncQueue(resumeDir) {
  while (activeSyncs < MAX_CONCURRENT_SYNCS && syncQueue.length > 0) {
    const applicationId = syncQueue.shift();
    queuedIds.delete(applicationId);
    activeSyncs += 1;

    getApplicationById(applicationId)
      .then((app) => (app ? pushApplicationToXhr(app, resumeDir) : null))
      .catch((err) => {
        console.error('[xHR Queue Worker]', err.message);
      })
      .finally(() => {
        activeSyncs -= 1;
        drainSyncQueue(resumeDir);
      });
  }
}

export function enqueueApplicationSync(applicationId, resumeDir) {
  if (!applicationId || queuedIds.has(applicationId)) return;
  queuedIds.add(applicationId);
  syncQueue.push(applicationId);
  drainSyncQueue(resumeDir);
}

export function getXhrConfig() {
  const baseUrl = (process.env.XHR_API_BASE_URL || '').trim().replace(/\/+$/, '');
  return {
    baseUrl,
    apiKey: (process.env.XHR_API_KEY || '').trim(),
    webhookSecret: (process.env.XHR_WEBHOOK_SECRET || '').trim(),
    candidateEndpoint:
      (process.env.XHR_CANDIDATE_ENDPOINT || '/api/integrations/website/applications').trim(),
    pollEnabled: String(process.env.XHR_JOBS_POLL_ENABLED || 'false').toLowerCase() === 'true',
    pollEndpoint: (process.env.XHR_JOBS_POLL_ENDPOINT || '/api/integrations/website/jobs').trim(),
    syncIntervalMs: Number(process.env.XHR_SYNC_INTERVAL_MS) || 60000,
    configured: Boolean(baseUrl),
  };
}

export function verifyXhrSignature(rawBody, signatureHeader, secret) {
  if (!secret) return true;
  if (!signatureHeader || !rawBody) return false;

  const provided = String(signatureHeader).replace(/^sha256=/i, '').trim();
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');

  const providedBuf = Buffer.from(provided, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return false;

  return timingSafeEqual(providedBuf, expectedBuf);
}

export function normalizeXhrJobPayload(payload = {}) {
  const requisitionId = String(
    payload.requisitionId || payload.xhrRequisitionId || payload.id || '',
  ).trim();
  const title = String(payload.jobTitle || payload.title || '').trim();
  const department = String(payload.department || 'Operations').trim();
  const location = String(payload.plantLocation || payload.location || 'Noida').trim();
  const summary = String(payload.description || payload.summary || '').trim();

  if (!requisitionId || !title) {
    throw new Error('requisitionId and title (or jobTitle) are required.');
  }

  const rawStatus = String(payload.status || 'open').toLowerCase();
  const status =
    rawStatus === 'closed' || rawStatus === 'filled' || rawStatus === 'cancelled'
      ? 'closed'
      : 'open';

  const slugBase = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const rawRequirements = payload.skillsRequired ?? payload.requirements ?? [];
  const requirements = Array.isArray(rawRequirements)
    ? rawRequirements.map((item) => String(item).trim()).filter(Boolean)
    : String(rawRequirements)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

  return {
    id: `xhr-${slugBase}-${requisitionId.toLowerCase().replace(/[^a-z0-9]+/g, '')}`.slice(0, 64) ||
      `xhr-${randomUUID().slice(0, 8)}`,
    xhrRequisitionId: requisitionId,
    sourceSystem: 'xHR',
    status,
    title,
    department,
    location,
    type: String(payload.employmentType || payload.type || 'Full-Time · On-Roll').trim(),
    experience: String(payload.experienceRange || payload.experience || '1–5 Years').trim(),
    shift: String(payload.shift || 'Day Shift').trim(),
    summary: summary || `${title} opening synced from ISMARTU xHR.`,
    requirements,
    createdAt: payload.createdAt || new Date().toISOString(),
  };
}

export async function syncJobFromXhrPayload(payload) {
  const normalized = normalizeXhrJobPayload(payload);
  return upsertJobByXhrId(normalized);
}

export async function pushApplicationToXhr(application, resumeDir) {
  const config = getXhrConfig();
  const attempts = (application.xhrSync?.attempts || 0) + 1;

  if (!config.configured) {
    return updateApplicationSync(application.id, {
      status: 'unconfigured',
      attempts,
      lastError: 'XHR_API_BASE_URL is not configured in backend/.env',
      lastAttemptAt: new Date().toISOString(),
    });
  }

  try {
    const form = new FormData();
    form.append('applicationId', application.id);
    form.append('jobId', application.jobId);
    form.append('xhrRequisitionId', application.xhrRequisitionId || '');
    form.append('jobTitle', application.jobTitle || '');
    form.append('fullName', application.fullName);
    form.append('email', application.email);
    form.append('phone', application.phone);
    form.append('currentLocation', application.currentLocation || '');
    form.append('experienceYears', application.experienceYears || '');
    form.append('currentCtc', application.currentCtc || '');
    form.append('expectedCtc', application.expectedCtc || '');
    form.append('noticePeriod', application.noticePeriod || '');
    form.append('sourcePortal', application.sourcePortal || 'Company Career Page');
    form.append('linkedinUrl', application.linkedinUrl || '');
    form.append('coverNote', application.coverNote || '');
    form.append('submittedAt', application.createdAt);

    if (application.resumeFile?.storedName) {
      const filePath = resolve(resumeDir, application.resumeFile.storedName);
      const buffer = await readFile(filePath);
      const blob = new Blob([buffer]);
      form.append('resume', blob, application.resumeFile.originalName || 'resume.pdf');
    }

    const headers = {};
    if (config.apiKey) {
      headers.Authorization = `Bearer ${config.apiKey}`;
      headers['X-API-Key'] = config.apiKey;
    }

    const targetUrl = `${config.baseUrl}${config.candidateEndpoint}`;
    const res = await fetch(targetUrl, {
      method: 'POST',
      headers,
      body: form,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || data.message || `xHR responded with HTTP ${res.status}`);
    }

    return updateApplicationSync(application.id, {
      status: 'synced',
      attempts,
      xhrCandidateId: data.candidateId || data.id || null,
      lastError: null,
      syncedAt: new Date().toISOString(),
      lastAttemptAt: new Date().toISOString(),
    });
  } catch (err) {
    return updateApplicationSync(application.id, {
      status: 'failed',
      attempts,
      lastError: err.message || 'Failed to sync application to xHR.',
      lastAttemptAt: new Date().toISOString(),
    });
  }
}

export async function pollJobsFromXhr() {
  const config = getXhrConfig();
  if (!config.configured || !config.pollEnabled) return { polled: false, count: 0 };

  const headers = {};
  if (config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
    headers['X-API-Key'] = config.apiKey;
  }

  const res = await fetch(`${config.baseUrl}${config.pollEndpoint}`, { headers });
  if (!res.ok) {
    throw new Error(`xHR jobs poll failed with HTTP ${res.status}`);
  }
  const data = await res.json();
  const items = Array.isArray(data.items) ? data.items : Array.isArray(data) ? data : [];

  for (const item of items) {
    await syncJobFromXhrPayload(item);
  }
  return { polled: true, count: items.length };
}

export function startXhrSyncWorker(resumeDir) {
  const config = getXhrConfig();
  const runTick = async () => {
    const currentConfig = getXhrConfig();
    if (!currentConfig.configured) return;

    try {
      if (currentConfig.pollEnabled) {
        await pollJobsFromXhr();
      }
      const apps = await listApplications();
      const pending = apps.filter((app) => {
        const st = app.xhrSync?.status;
        const attempts = app.xhrSync?.attempts || 0;
        return (st === 'pending' || st === 'failed') && attempts < MAX_SYNC_ATTEMPTS;
      });
      for (const app of pending) {
        enqueueApplicationSync(app.id, resumeDir);
      }
    } catch (err) {
      console.error('[xHR Sync Worker]', err.message);
    }
  };

  const timer = setInterval(runTick, config.syncIntervalMs);
  timer.unref?.();
  return timer;
}
