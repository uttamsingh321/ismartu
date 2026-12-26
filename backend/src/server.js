import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import multer from 'multer';
import { productLines } from './data/products.js';
import { companyData } from './data/companyData.js';
import { listInquiries, saveInquiry } from './storage/inquiryStore.js';
import { createJob, deleteJob, getJobById, listJobs } from './storage/jobStore.js';
import {
  ATS_STAGES,
  getApplicationById,
  listApplications,
  saveApplication,
  updateApplicationAts,
} from './storage/applicationStore.js';
import {
  enqueueApplicationSync,
  getXhrConfig,
  pushApplicationToXhr,
  startXhrSyncWorker,
  syncJobFromXhrPayload,
  verifyXhrSignature,
} from './integrations/xhrEngine.js';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = resolve(__dirname, '../uploads/resumes');
mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
    filename: (_req, file, cb) => {
      const safeExt = extname(file.originalname || '').slice(0, 10);
      cb(null, `${Date.now()}-${randomUUID().slice(0, 8)}${safeExt}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((origin) => origin.trim()),
  }),
);
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ismartu-backend',
    pid: process.pid,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/ready', async (_req, res) => {
  try {
    await listJobs();
    res.json({ ready: true, pid: process.pid });
  } catch {
    res.status(503).json({ ready: false });
  }
});

app.get('/api/products', (_req, res) => {
  res.json({ items: productLines });
});

app.get('/api/company', (_req, res) => {
  res.json(companyData);
});

app.get('/api/innovation-hub', (_req, res) => {
  res.json({
    pillars: [
      {
        id: 'smt-automation',
        title: 'Precision SMT & Cleanroom Assembly',
        summary:
          'High-volume Surface-Mount Technology (SMT) lines and cleanroom assembly across 4 India manufacturing centers in Noida.',
      },
      {
        id: 'rd-engineering',
        title: 'R&D & Product Engineering',
        summary:
          '4 dedicated R&D centres focused on smart device product engineering, RF, and acoustic testing.',
      },
      {
        id: 'quality-esd-standards',
        title: 'Quality, ESD & Environmental Standards',
        summary:
          'Certified to ISO 9001:2015, ISO 14001:2015, and ANSI-ESD S20.20-2021 for end-to-end process control and ESD-safe floors.',
      },
      {
        id: 'seven-s-excellence',
        title: '7S Shop-Floor Excellence',
        summary:
          'Standardized 7S discipline (Sort, Straighten, Shine, Standardize, Sustain, Safety, Save) driving safe, energy-conscious operations.',
      },
      {
        id: 'glocal-scale',
        title: 'Glocal Strategy & Strategic Scale',
        summary:
          'Think globally, act locally — advancing Made in India, Made for India, and Export from India alongside the 2025 Dixon joint venture.',
      },
    ],
  });
});

app.get('/api/jobs', async (req, res, next) => {
  try {
    const { department, search, includeClosed } = req.query;
    let items = await listJobs();
    if (includeClosed !== 'true') {
      items = items.filter((job) => job.status !== 'closed');
    }
    if (department && department !== 'All') {
      items = items.filter((job) => job.department === department);
    }
    if (search?.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(
        (job) =>
          job.title.toLowerCase().includes(q) ||
          job.department.toLowerCase().includes(q) ||
          job.location.toLowerCase().includes(q),
      );
    }
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

app.get('/api/jobs/:id', async (req, res, next) => {
  try {
    const job = await getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job opening not found.' });
    }
    return res.json({ job });
  } catch (err) {
    return next(err);
  }
});

app.post('/api/jobs', async (req, res, next) => {
  try {
    const { title, department, location, type, experience, shift, summary, requirements } =
      req.body ?? {};

    if (!title?.trim() || !department?.trim() || !location?.trim() || !summary?.trim()) {
      return res.status(400).json({
        error: 'Title, department, location, and job summary are required.',
      });
    }

    const slugBase = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const job = {
      id: `${slugBase}-${randomUUID().slice(0, 6)}`,
      title: title.trim(),
      department: department.trim(),
      location: location.trim(),
      type: type?.trim() || 'Full-Time · On-Roll',
      experience: experience?.trim() || '1–5 Years',
      shift: shift?.trim() || 'Day Shift',
      summary: summary.trim(),
      requirements: Array.isArray(requirements)
        ? requirements.filter(Boolean)
        : String(requirements || '')
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean),
      createdAt: new Date().toISOString(),
    };

    await createJob(job);
    return res.status(201).json({ job });
  } catch (err) {
    return next(err);
  }
});

app.delete('/api/jobs/:id', async (req, res, next) => {
  try {
    const deleted = await deleteJob(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Job opening not found.' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/applications', async (req, res, next) => {
  try {
    const all = await listApplications();
    const { jobId, stage, search, page, limit } = req.query;

    const stageCounts = ATS_STAGES.reduce((acc, s) => {
      acc[s] = 0;
      return acc;
    }, {});

    for (const app of all) {
      const s = app.ats?.stage || 'New';
      if (stageCounts[s] !== undefined) stageCounts[s] += 1;
    }

    let filtered = all;
    if (jobId && jobId !== 'All') {
      filtered = filtered.filter((app) => app.jobId === jobId);
    }
    if (stage && stage !== 'All') {
      filtered = filtered.filter((app) => (app.ats?.stage || 'New') === stage);
    }
    if (search?.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter(
        (app) =>
          app.fullName.toLowerCase().includes(q) ||
          app.email.toLowerCase().includes(q) ||
          (app.jobTitle || '').toLowerCase().includes(q) ||
          (app.sourcePortal || '').toLowerCase().includes(q),
      );
    }

    const total = filtered.length;
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = limit ? Math.min(100, Math.max(1, Number(limit) || 20)) : total || 20;
    const totalPages = Math.max(1, Math.ceil(total / limitNum));
    const start = (pageNum - 1) * limitNum;
    const items = page || limit ? filtered.slice(start, start + limitNum) : filtered;

    res.json({ items, total, page: pageNum, totalPages, stageCounts });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/applications/:id/ats', async (req, res, next) => {
  try {
    const { stage, rating, note } = req.body ?? {};
    if (stage && !ATS_STAGES.includes(stage)) {
      return res.status(400).json({
        error: `Invalid ATS stage. Allowed: ${ATS_STAGES.join(', ')}`,
      });
    }
    const updated = await updateApplicationAts(req.params.id, {
      stage,
      rating: rating !== undefined ? Number(rating) : undefined,
      note,
    });
    if (!updated) {
      return res.status(404).json({ error: 'Application not found.' });
    }
    return res.json({ application: updated });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/applications/resume/:storedName', (req, res) => {
  const safeName = basename(req.params.storedName || '');
  if (!safeName) {
    return res.status(400).json({ error: 'Invalid resume filename.' });
  }
  const filePath = resolve(UPLOAD_DIR, safeName);
  return res.download(filePath, safeName, (err) => {
    if (err && !res.headersSent) {
      res.status(404).json({ error: 'Resume file not found.' });
    }
  });
});

app.post('/api/applications', upload.single('resume'), async (req, res, next) => {
  try {
    const {
      jobId,
      jobTitle,
      fullName,
      email,
      phone,
      currentLocation,
      experienceYears,
      currentCtc,
      expectedCtc,
      noticePeriod,
      sourcePortal,
      linkedinUrl,
      coverNote,
    } = req.body ?? {};

    if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !jobId?.trim()) {
      return res.status(400).json({
        error: 'Job selection, full name, email, and phone number are required.',
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        error: 'Please provide a valid email address.',
      });
    }

    const linkedJob = await getJobById(jobId.trim());

    const application = {
      id: `APP-${randomUUID().slice(0, 8).toUpperCase()}`,
      jobId: jobId.trim(),
      xhrRequisitionId: linkedJob?.xhrRequisitionId || null,
      jobTitle: jobTitle?.trim() || linkedJob?.title || jobId.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      currentLocation: currentLocation?.trim() || '',
      experienceYears: experienceYears?.trim() || '',
      currentCtc: currentCtc?.trim() || '',
      expectedCtc: expectedCtc?.trim() || '',
      noticePeriod: noticePeriod?.trim() || '',
      sourcePortal: sourcePortal?.trim() || 'Company Career Page',
      linkedinUrl: linkedinUrl?.trim() || '',
      coverNote: coverNote?.trim() || '',
      resumeFile: req.file
        ? {
            originalName: req.file.originalname,
            storedName: req.file.filename,
            size: req.file.size,
          }
        : null,
      ats: {
        stage: 'New',
        rating: 0,
        notes: [],
        updatedAt: new Date().toISOString(),
      },
      xhrSync: {
        status: 'pending',
        attempts: 0,
      },
      createdAt: new Date().toISOString(),
    };

    await saveApplication(application);
    // Bounded concurrency queue prevents 1,000 simultaneous outbound uploads
    enqueueApplicationSync(application.id, UPLOAD_DIR);
    return res.status(201).json({ application });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/inquiries', async (_req, res, next) => {
  try {
    const items = await listInquiries();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

app.post('/api/inquiries', async (req, res, next) => {
  try {
    const { name, company, email, category, message } = req.body ?? {};

    if (!name?.trim() || !company?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        error: 'Name, company, email, and project details are required.',
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        error: 'Please provide a valid work email address.',
      });
    }

    const inquiry = {
      id: randomUUID(),
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      category: category?.trim() || 'Smartphones & Mobile Devices',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    await saveInquiry(inquiry);
    return res.status(201).json({ inquiry });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/integrations/xhr/status', async (_req, res, next) => {
  try {
    const config = getXhrConfig();
    const apps = await listApplications();
    const summary = apps.reduce(
      (acc, app) => {
        const st = app.xhrSync?.status || 'unconfigured';
        acc[st] = (acc[st] || 0) + 1;
        return acc;
      },
      { synced: 0, pending: 0, failed: 0, unconfigured: 0 },
    );

    res.json({
      configured: config.configured,
      baseUrl: config.baseUrl || null,
      pollEnabled: config.pollEnabled,
      summary,
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/integrations/xhr/jobs', async (req, res, next) => {
  try {
    const config = getXhrConfig();
    const signature = req.get('x-xhr-signature');
    if (!verifyXhrSignature(req.rawBody, signature, config.webhookSecret)) {
      return res.status(401).json({ error: 'Invalid xHR webhook signature.' });
    }

    const payload = req.body;
    const items = Array.isArray(payload) ? payload : Array.isArray(payload?.items) ? payload.items : [payload];
    const results = [];
    for (const item of items) {
      const result = await syncJobFromXhrPayload(item);
      results.push(result);
    }

    return res.status(200).json({ ok: true, results });
  } catch (err) {
    if (err.message?.includes('required')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

app.post('/api/integrations/xhr/retry/:applicationId', async (req, res, next) => {
  try {
    const application = await getApplicationById(req.params.applicationId);
    if (!application) {
      return res.status(404).json({ error: 'Application not found.' });
    }
    const updated = await pushApplicationToXhr(application, UPLOAD_DIR);
    return res.json({ application: updated });
  } catch (err) {
    return next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const server = app.listen(PORT, () => {
  console.log(`ISMARTU backend listening on http://localhost:${PORT} (pid=${process.pid})`);
  if (process.env.ENABLE_SYNC_WORKER !== 'false') {
    startXhrSyncWorker(UPLOAD_DIR);
  }
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

const gracefulShutdown = (signal) => {
  console.log(`[Server] ${signal} received, draining active connections...`);
  server.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 15000).unref();
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
