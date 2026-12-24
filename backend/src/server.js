import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import multer from 'multer';
import { productLines } from './data/products.js';
import { companyData } from './data/companyData.js';
import { listInquiries, saveInquiry } from './storage/inquiryStore.js';
import { createJob, getJobById, listJobs } from './storage/jobStore.js';
import { listApplications, saveApplication } from './storage/applicationStore.js';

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
const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((origin) => origin.trim()),
  }),
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ismartu-backend',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/products', (_req, res) => {
  res.json({ items: productLines });
});

app.get('/api/company', (_req, res) => {
  res.json(companyData);
});

app.get('/api/jobs', async (req, res, next) => {
  try {
    const { department, search } = req.query;
    let items = await listJobs();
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

app.get('/api/applications', async (_req, res, next) => {
  try {
    const items = await listApplications();
    res.json({ items });
  } catch (err) {
    next(err);
  }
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

    const application = {
      id: `APP-${randomUUID().slice(0, 8).toUpperCase()}`,
      jobId: jobId.trim(),
      jobTitle: jobTitle?.trim() || jobId.trim(),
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
      createdAt: new Date().toISOString(),
    };

    await saveApplication(application);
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

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`ISMARTU backend listening on http://localhost:${PORT}`);
});
