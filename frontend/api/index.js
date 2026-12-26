import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { DEFAULT_ISMARTU_DATA } from '../src/data/ismartuData.js';
import { INNOVATION_HUB_PILLARS } from '../src/data/innovationHubData.js';

const JOBS_FILE = '/tmp/ismartu-jobs.json';
const APPS_FILE = '/tmp/ismartu-applications.json';
const INQUIRIES_FILE = '/tmp/ismartu-inquiries.json';
const ATS_STAGES = ['New', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

const INITIAL_JOBS = [
  {
    id: 'smt-process-engineer',
    title: 'SMT Process Engineer',
    department: 'SMT & Production',
    location: 'Noida (D-198 / D-199, Sector 63)',
    type: 'Full-Time · On-Roll',
    experience: '2–5 Years',
    shift: 'Day / Night Rotational (8:00 AM – 4:45 PM / 8:00 PM – 4:45 AM)',
    summary:
      'Own high-speed Surface-Mount Technology (SMT) line setup, solder paste inspection (SPI), reflow profiling, and 3D AOI yield optimization for smartphone & wearable PCBAs.',
    requirements: [
      'B.Tech / Diploma in Electronics or Mechanical Engineering',
      'Hands-on experience with FUJI NXT / ASM SMT placement machines',
      'Strong knowledge of IPC-A-610, ESD S20.20, and 7S shop-floor standards',
    ],
  },
  {
    id: 'quality-assurance-lead',
    title: 'Quality Assurance Lead (RF & Acoustic Testing)',
    department: 'Quality & Reliability',
    location: 'Noida (C-39, Phase II)',
    type: 'Full-Time · On-Roll',
    experience: '4–7 Years',
    shift: 'Day Shift (8:00 AM – 5:00 PM)',
    summary:
      'Lead IQC, IPQC, and FQC teams across smartphone, TWS earbud, and smart speaker assembly lines, ensuring ISO 9001:2015 and zero-defect dispatch compliance.',
    requirements: [
      'B.E. / B.Tech in ECE or Instrumentation',
      'Experience with RF calibration, acoustic chamber testing, and thermal cycling',
      'Proven track record in root-cause analysis (8D / CAPA) and yield improvement',
    ],
  },
  {
    id: 'assembly-line-supervisor',
    title: 'Assembly Line Supervisor (Mobile & Audio)',
    department: 'Assembly Operations',
    location: 'Noida (D-197 / D-198, Sector 63)',
    type: 'Full-Time · On-Roll',
    experience: '3–6 Years',
    shift: 'Day / Night Rotational (8:00 AM – 5:00 PM / 8:00 PM – 5:00 AM)',
    summary:
      'Manage daily target output, manpower balancing, ESD compliance, and Best Line KPIs (APD/PPD) for high-volume consumer electronics assembly.',
    requirements: [
      'Diploma / Graduate with EMS or consumer electronics line leadership experience',
      'Strong command of 7S, takt-time balancing, and shop-floor safety',
      'Ability to coach operators and drive first-pass yield targets',
    ],
  },
];

async function readStore(file, fallback) {
  try {
    const raw = await readFile(file, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

async function writeStore(file, data) {
  await writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function parseMultipartForm(buf, contentType) {
  const match = /boundary=([^;]+)/i.exec(contentType || '');
  if (!match) return { fields: {}, file: null };
  const boundary = match[1].replace(/^"|"$/g, '');
  const raw = buf.toString('latin1');
  const parts = raw.split(`--${boundary}`);
  const fields = {};
  let file = null;

  for (const part of parts) {
    const sepIdx = part.indexOf('\r\n\r\n');
    if (sepIdx < 0) continue;
    const header = part.slice(0, sepIdx);
    const body = part.slice(sepIdx + 4, part.endsWith('\r\n') ? -2 : undefined);
    const nameMatch = /name="([^"]+)"/i.exec(header);
    if (!nameMatch) continue;
    const fieldName = nameMatch[1];
    const fileMatch = /filename="([^"]*)"/i.exec(header);
    if (fileMatch && fileMatch[1]) {
      file = {
        originalName: fileMatch[1],
        storedName: `${Date.now()}-${fileMatch[1].replace(/[^a-zA-Z0-9._-]/g, '_')}`,
        size: Buffer.byteLength(body, 'latin1'),
      };
    } else {
      fields[fieldName] = Buffer.from(body, 'latin1').toString('utf8');
    }
  }
  return { fields, file };
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = (req.method || 'GET').toUpperCase();

  try {
    if (path === '/api/health' && method === 'GET') {
      return sendJson(res, 200, {
        status: 'ok',
        service: 'ismartu-vercel-api',
        timestamp: new Date().toISOString(),
      });
    }

    if (path === '/api/ready' && method === 'GET') {
      return sendJson(res, 200, { ready: true });
    }

    if (path === '/api/company' && method === 'GET') {
      return sendJson(res, 200, DEFAULT_ISMARTU_DATA);
    }

    if (path === '/api/innovation-hub' && method === 'GET') {
      return sendJson(res, 200, { pillars: INNOVATION_HUB_PILLARS });
    }

    if (path === '/api/jobs' && method === 'GET') {
      let items = await readStore(JOBS_FILE, INITIAL_JOBS);
      const dept = url.searchParams.get('department');
      const search = url.searchParams.get('search');
      if (dept && dept !== 'All') {
        items = items.filter((j) => j.department === dept);
      }
      if (search?.trim()) {
        const q = search.trim().toLowerCase();
        items = items.filter(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.department.toLowerCase().includes(q) ||
            j.location.toLowerCase().includes(q),
        );
      }
      return sendJson(res, 200, { items });
    }

    if (path === '/api/jobs' && method === 'POST') {
      const raw = await readRawBody(req);
      const body = JSON.parse(raw.toString('utf8') || '{}');
      const { title, department, location, type, experience, shift, summary, requirements } = body;
      if (!title?.trim() || !department?.trim() || !location?.trim() || !summary?.trim()) {
        return sendJson(res, 400, {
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
              .map((l) => l.trim())
              .filter(Boolean),
        createdAt: new Date().toISOString(),
      };
      const jobs = await readStore(JOBS_FILE, INITIAL_JOBS);
      jobs.unshift(job);
      await writeStore(JOBS_FILE, jobs);
      return sendJson(res, 201, { job });
    }

    if (path.startsWith('/api/jobs/') && method === 'DELETE') {
      const id = decodeURIComponent(path.slice('/api/jobs/'.length));
      const jobs = await readStore(JOBS_FILE, INITIAL_JOBS);
      const next = jobs.filter((j) => j.id !== id);
      if (next.length === jobs.length) {
        return sendJson(res, 404, { error: 'Job opening not found.' });
      }
      await writeStore(JOBS_FILE, next);
      return sendJson(res, 200, { deleted: true, id });
    }

    if (path === '/api/applications' && method === 'GET') {
      const items = await readStore(APPS_FILE, []);
      const stageCounts = ATS_STAGES.reduce((acc, s) => {
        acc[s] = 0;
        return acc;
      }, {});
      for (const app of items) {
        const s = app.ats?.stage || 'New';
        if (stageCounts[s] !== undefined) stageCounts[s] += 1;
      }
      return sendJson(res, 200, {
        items,
        total: items.length,
        page: 1,
        totalPages: 1,
        stageCounts,
      });
    }

    if (path === '/api/applications' && method === 'POST') {
      const raw = await readRawBody(req);
      const ctype = req.headers['content-type'] || '';
      const parsed = ctype.includes('multipart/form-data')
        ? parseMultipartForm(raw, ctype)
        : { fields: JSON.parse(raw.toString('utf8') || '{}'), file: null };

      const f = parsed.fields;
      if (!f.fullName?.trim() || !f.email?.trim() || !f.phone?.trim() || !f.jobId?.trim()) {
        return sendJson(res, 400, {
          error: 'Job selection, full name, email, and phone number are required.',
        });
      }

      const application = {
        id: `APP-${randomUUID().slice(0, 8).toUpperCase()}`,
        jobId: f.jobId.trim(),
        jobTitle: f.jobTitle?.trim() || f.jobId.trim(),
        fullName: f.fullName.trim(),
        email: f.email.trim(),
        phone: f.phone.trim(),
        currentLocation: f.currentLocation?.trim() || '',
        experienceYears: f.experienceYears?.trim() || '',
        currentCtc: f.currentCtc?.trim() || '',
        expectedCtc: f.expectedCtc?.trim() || '',
        noticePeriod: f.noticePeriod?.trim() || '',
        sourcePortal: f.sourcePortal?.trim() || 'Company Career Page',
        linkedinUrl: f.linkedinUrl?.trim() || '',
        coverNote: f.coverNote?.trim() || '',
        resumeFile: parsed.file,
        ats: { stage: 'New', rating: 0, notes: [], updatedAt: new Date().toISOString() },
        xhrSync: {
          status: process.env.XHR_API_BASE_URL ? 'pending' : 'unconfigured',
          attempts: 0,
        },
        createdAt: new Date().toISOString(),
      };
      const apps = await readStore(APPS_FILE, []);
      apps.unshift(application);
      await writeStore(APPS_FILE, apps);
      return sendJson(res, 201, { application });
    }

    if (path.startsWith('/api/applications/') && path.endsWith('/ats') && method === 'PATCH') {
      const id = decodeURIComponent(
        path.slice('/api/applications/'.length, -'/ats'.length),
      );
      const raw = await readRawBody(req);
      const { stage, rating, note } = JSON.parse(raw.toString('utf8') || '{}');
      const apps = await readStore(APPS_FILE, []);
      const idx = apps.findIndex((a) => a.id === id);
      if (idx < 0) return sendJson(res, 404, { error: 'Application not found.' });
      const cur = apps[idx].ats || { stage: 'New', rating: 0, notes: [] };
      const notes = Array.isArray(cur.notes) ? [...cur.notes] : [];
      if (note && String(note).trim()) {
        notes.unshift({ text: String(note).trim(), createdAt: new Date().toISOString() });
      }
      apps[idx].ats = {
        stage: stage && ATS_STAGES.includes(stage) ? stage : cur.stage,
        rating: typeof rating === 'number' ? rating : cur.rating,
        notes,
        updatedAt: new Date().toISOString(),
      };
      await writeStore(APPS_FILE, apps);
      return sendJson(res, 200, { application: apps[idx] });
    }

    if (path === '/api/inquiries' && method === 'POST') {
      const raw = await readRawBody(req);
      const { name, company, email, category, message } = JSON.parse(raw.toString('utf8') || '{}');
      if (!name?.trim() || !company?.trim() || !email?.trim() || !message?.trim()) {
        return sendJson(res, 400, {
          error: 'Name, company, email, and project details are required.',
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
      const inquiries = await readStore(INQUIRIES_FILE, []);
      inquiries.unshift(inquiry);
      await writeStore(INQUIRIES_FILE, inquiries);
      return sendJson(res, 201, { inquiry });
    }

    if (path === '/api/integrations/xhr/status' && method === 'GET') {
      const apps = await readStore(APPS_FILE, []);
      const summary = apps.reduce(
        (acc, app) => {
          const st = app.xhrSync?.status || 'unconfigured';
          acc[st] = (acc[st] || 0) + 1;
          return acc;
        },
        { synced: 0, pending: 0, failed: 0, unconfigured: 0 },
      );
      return sendJson(res, 200, {
        configured: Boolean(process.env.XHR_API_BASE_URL),
        baseUrl: process.env.XHR_API_BASE_URL || null,
        pollEnabled: false,
        summary,
      });
    }

    return sendJson(res, 404, { error: 'API route not found.' });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
}
