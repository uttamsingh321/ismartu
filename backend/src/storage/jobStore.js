import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialJobs } from '../data/jobs.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = resolve(__dirname, '../../data/jobs.json');

let writeChain = Promise.resolve();
function withWriteLock(fn) {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => {});
  return next;
}

async function writeAtomic(jobs) {
  const tmpFile = `${DATA_FILE}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmpFile, JSON.stringify(jobs, null, 2) + '\n', 'utf8');
  await rename(tmpFile, DATA_FILE);
}

async function ensureStore() {
  await mkdir(dirname(DATA_FILE), { recursive: true });
  try {
    await readFile(DATA_FILE, 'utf8');
  } catch {
    await writeAtomic(initialJobs);
  }
}

export async function listJobs() {
  await ensureStore();
  const raw = await readFile(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : initialJobs;
}

export async function getJobById(id) {
  const jobs = await listJobs();
  return jobs.find((job) => job.id === id) || null;
}

export async function createJob(job) {
  return withWriteLock(async () => {
    const jobs = await listJobs();
    jobs.unshift(job);
    await writeAtomic(jobs);
    return job;
  });
}

export async function upsertJobByXhrId(xhrJob) {
  return withWriteLock(async () => {
    const jobs = await listJobs();
    const idx = jobs.findIndex(
      (job) =>
        (xhrJob.xhrRequisitionId && job.xhrRequisitionId === xhrJob.xhrRequisitionId) ||
        job.id === xhrJob.id,
    );

    if (idx >= 0) {
      const updated = {
        ...jobs[idx],
        ...xhrJob,
        id: jobs[idx].id,
        updatedAt: new Date().toISOString(),
      };
      jobs[idx] = updated;
      await writeAtomic(jobs);
      return { job: updated, action: 'updated' };
    }

    jobs.unshift(xhrJob);
    await writeAtomic(jobs);
    return { job: xhrJob, action: 'created' };
  });
}

export async function deleteJob(id) {
  return withWriteLock(async () => {
    const jobs = await listJobs();
    const nextJobs = jobs.filter((job) => job.id !== id);
    if (nextJobs.length === jobs.length) {
      return false;
    }
    await writeAtomic(nextJobs);
    return true;
  });
}
