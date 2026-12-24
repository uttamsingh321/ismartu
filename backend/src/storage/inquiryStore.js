import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = resolve(__dirname, '../../data/inquiries.json');

async function ensureStore() {
  await mkdir(dirname(DATA_FILE), { recursive: true });
  try {
    await readFile(DATA_FILE, 'utf8');
  } catch {
    await writeFile(DATA_FILE, '[]\n', 'utf8');
  }
}

export async function listInquiries() {
  await ensureStore();
  const raw = await readFile(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

export async function saveInquiry(inquiry) {
  const inquiries = await listInquiries();
  inquiries.unshift(inquiry);
  await writeFile(DATA_FILE, JSON.stringify(inquiries, null, 2) + '\n', 'utf8');
  return inquiry;
}
