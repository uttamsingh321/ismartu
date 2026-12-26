import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(__dirname, '../../data');
const LEGACY_JSON_FILE = resolve(DATA_DIR, 'applications.json');
const NDJSON_FILE = resolve(DATA_DIR, 'applications.ndjson');

export const ATS_STAGES = ['New', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

let writeChain = Promise.resolve();
function withWriteLock(fn) {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => {});
  return next;
}

async function ensureStore() {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await readFile(NDJSON_FILE, 'utf8');
  } catch {
    // Migrate legacy applications.json if present
    let initialLines = '';
    try {
      const legacyRaw = await readFile(LEGACY_JSON_FILE, 'utf8');
      const parsed = JSON.parse(legacyRaw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Store oldest-first in append log so newest-first order is preserved on fold
        initialLines = parsed
          .slice()
          .reverse()
          .map((item) => JSON.stringify(item))
          .join('\n') + '\n';
      }
    } catch {
      // No legacy file
    }
    await appendFile(NDJSON_FILE, initialLines, 'utf8');
  }
}

export async function listApplications() {
  await ensureStore();
  const raw = await readFile(NDJSON_FILE, 'utf8');
  const map = new Map();

  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const record = JSON.parse(trimmed);
      if (record._patchId) {
        const existing = map.get(record._patchId);
        if (existing) {
          if (record.xhrSync) {
            existing.xhrSync = { ...(existing.xhrSync || {}), ...record.xhrSync };
          }
          if (record.ats) {
            const currentNotes = Array.isArray(existing.ats?.notes) ? existing.ats.notes : [];
            const nextNotes = record.note ? [record.note, ...currentNotes] : currentNotes;
            existing.ats = {
              ...(existing.ats || { stage: 'New', rating: 0, notes: [] }),
              ...record.ats,
              notes: nextNotes,
            };
          }
        }
      } else if (record.id) {
        map.set(record.id, record);
      }
    } catch {
      // Skip malformed line
    }
  }

  // Return newest first
  return Array.from(map.values()).reverse();
}

export async function saveApplication(application) {
  return withWriteLock(async () => {
    await ensureStore();
    await appendFile(NDJSON_FILE, JSON.stringify(application) + '\n', 'utf8');
    return application;
  });
}

export async function getApplicationById(id) {
  const applications = await listApplications();
  return applications.find((app) => app.id === id) || null;
}

export async function updateApplicationSync(id, xhrSyncPatch) {
  return withWriteLock(async () => {
    await ensureStore();
    const patchRecord = { _patchId: id, xhrSync: xhrSyncPatch };
    await appendFile(NDJSON_FILE, JSON.stringify(patchRecord) + '\n', 'utf8');
    return getApplicationById(id);
  });
}

export async function updateApplicationAts(id, { stage, rating, note }) {
  return withWriteLock(async () => {
    await ensureStore();
    const existing = await getApplicationById(id);
    if (!existing) return null;

    const currentAts = existing.ats || { stage: 'New', rating: 0, notes: [] };
    const patchRecord = {
      _patchId: id,
      ats: {
        stage: stage && ATS_STAGES.includes(stage) ? stage : currentAts.stage || 'New',
        rating:
          typeof rating === 'number' && rating >= 0 && rating <= 5
            ? rating
            : currentAts.rating || 0,
        updatedAt: new Date().toISOString(),
      },
      ...(note && String(note).trim()
        ? {
            note: {
              text: String(note).trim(),
              createdAt: new Date().toISOString(),
            },
          }
        : {}),
    };

    await appendFile(NDJSON_FILE, JSON.stringify(patchRecord) + '\n', 'utf8');
    return getApplicationById(id);
  });
}
