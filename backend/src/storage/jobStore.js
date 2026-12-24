import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialJobs } from '../data/jobs.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = resolve(__dirname, '../../data/jobs.json');

async function ensureStore() {
  await mkdir(dirname(DATA_FILE), { recursive: true });
  try {
    await readFile(DATA_FILE, 'utf8');
  } catch {
    await writeFile(DATA_FILE, JSON.stringify(initialJobs, null, 2) + '\n', 'utf8');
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
  const jobs = await listJobs();
  jobs.unshift(job);
  await writeFile(DATA_FILE, JSON.stringify(jobs, null, 2) + '\n', 'utf8');
  return job;
}
