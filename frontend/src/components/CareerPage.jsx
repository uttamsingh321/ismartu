import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  Copy,
  FileUp,
  MapPin,
  Plus,
  Search,
  Send,
  Share2,
  X,
} from 'lucide-react';

const PORTAL_SOURCES = [
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'naukri', label: 'Naukri.com' },
  { key: 'indeed', label: 'Indeed' },
  { key: 'referral', label: 'Employee Referral' },
  { key: 'career-page', label: 'Company Career Page' },
];

const FALLBACK_JOBS = [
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
      'Hands-on experience with Yamaha / Fuji / ASM SMT placement machines',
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

function normalizeSourceLabel(rawSource) {
  if (!rawSource) return 'Company Career Page';
  const lower = rawSource.toLowerCase();
  if (lower.includes('linkedin')) return 'LinkedIn';
  if (lower.includes('naukri')) return 'Naukri.com';
  if (lower.includes('indeed')) return 'Indeed';
  if (lower.includes('referral')) return 'Employee Referral';
  return rawSource;
}

export default function CareerPage({ initialJobId = '', initialSource = '', onBackHome }) {
  const [jobs, setJobs] = useState(FALLBACK_JOBS);
  const [selectedJobId, setSelectedJobId] = useState(initialJobId);
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  // HR Post Job modal
  const [showPostModal, setShowPostModal] = useState(false);
  const [postingJob, setPostingJob] = useState(false);
  const [postJobError, setPostJobError] = useState('');
  const [newJob, setNewJob] = useState({
    title: '',
    department: 'SMT & Production',
    location: 'Noida (Sector 63)',
    experience: '2–5 Years',
    shift: 'Day Shift (8:00 AM – 5:00 PM)',
    summary: '',
    requirements: '',
  });

  // Candidate Application form
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [applicationResult, setApplicationResult] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    experienceYears: '',
    currentCtc: '',
    expectedCtc: '',
    noticePeriod: '30 Days',
    sourcePortal: normalizeSourceLabel(initialSource),
    linkedinUrl: '',
    coverNote: '',
  });

  const apiBase = import.meta.env.VITE_API_URL || '';

  useEffect(() => {
    if (!showPostModal) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPostModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showPostModal]);

  useEffect(() => {
    fetch(`${apiBase}/api/jobs`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setJobs(data.items);
          setSelectedJobId((prev) => {
            if (prev && data.items.some((j) => j.id === prev)) return prev;
            return data.items[0].id;
          });
        }
      })
      .catch(() => {
        setSelectedJobId((prev) => prev || FALLBACK_JOBS[0].id);
      });
  }, [apiBase]);

  const departments = useMemo(() => {
    const set = new Set(jobs.map((j) => j.department));
    return ['All', ...Array.from(set)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesDept =
        departmentFilter === 'All' || job.department === departmentFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [jobs, departmentFilter, searchQuery]);

  const selectedJob =
    jobs.find((j) => j.id === selectedJobId) || filteredJobs[0] || jobs[0];

  const handleCopyPortalLink = async (jobId, sourceKey) => {
    const url = `${window.location.origin}/careers?job=${encodeURIComponent(
      jobId,
    )}&source=${encodeURIComponent(sourceKey)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(`${jobId}:${sourceKey}`);
      setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      window.prompt('Copy this job portal apply link:', url);
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setPostingJob(true);
    setPostJobError('');

    try {
      const res = await fetch(`${apiBase}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to publish job.');
      }

      setJobs((prev) => [data.job, ...prev]);
      setSelectedJobId(data.job.id);
      setShowPostModal(false);
      setNewJob({
        title: '',
        department: 'SMT & Production',
        location: 'Noida (Sector 63)',
        experience: '2–5 Years',
        shift: 'Day Shift (8:00 AM – 5:00 PM)',
        summary: '',
        requirements: '',
      });
    } catch (err) {
      setPostJobError(err.message || 'Unable to post job.');
    } finally {
      setPostingJob(false);
    }
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;
    setSubmitting(true);
    setSubmitError('');

    try {
      const body = new FormData();
      body.append('jobId', selectedJob.id);
      body.append('jobTitle', selectedJob.title);
      body.append('fullName', form.fullName);
      body.append('email', form.email);
      body.append('phone', form.phone);
      body.append('currentLocation', form.currentLocation);
      body.append('experienceYears', form.experienceYears);
      body.append('currentCtc', form.currentCtc);
      body.append('expectedCtc', form.expectedCtc);
      body.append('noticePeriod', form.noticePeriod);
      body.append('sourcePortal', form.sourcePortal);
      body.append('linkedinUrl', form.linkedinUrl);
      body.append('coverNote', form.coverNote);
      if (resumeFile) {
        body.append('resume', resumeFile);
      }

      const res = await fetch(`${apiBase}/api/applications`, {
        method: 'POST',
        body,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status >= 500 && !data.error) {
          throw new Error(
            'Backend API is not reachable. Please start the backend server on port 5000.',
          );
        }
        throw new Error(data.error || 'Failed to submit job application.');
      }

      setApplicationResult(data.application);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-up bg-[#F7F8FA] pb-20">
      {/* Career Hero Banner */}
      <section className="bg-[#0A0A0B] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to ISMARTU Home
            </button>

            <button
              type="button"
              onClick={() => setShowPostModal(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E30613] hover:bg-[#E30613]"
            >
              <Plus className="h-4 w-4" />
              HR: Post New Job
            </button>
          </div>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              ISMARTU INDIA Careers · Noida &amp; R&amp;D Centres
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Build the Future of Electronics Manufacturing in India.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Explore on-roll opportunities across SMT, Assembly, Quality, R&amp;D,
              and Supply Chain. Candidates arriving from LinkedIn, Naukri.com, or
              partner job portals can apply directly below.
            </p>
          </div>

          {initialSource && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E30613]/40 bg-[#E30613]/15 px-4 py-1.5 text-xs font-semibold text-white">
              <Share2 className="h-3.5 w-3.5 text-[#E30613]" />
              Redirected from {normalizeSourceLabel(initialSource)} · Job pre-selected
            </div>
          )}
        </div>
      </section>

      {/* Main Content: Job List + Application Form */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Search, Filters & Open Roles */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search role, department, or Noida plant..."
                  className="w-full rounded-lg border border-neutral-200 bg-[#F7F8FA] py-2 pr-3 pl-9 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartmentFilter(dept)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      departmentFilter === dept
                        ? 'bg-[#0A0A0B] text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredJobs.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                return (
                  <div
                    key={job.id}
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setApplicationResult(null);
                    }}
                    className={`card-lift cursor-pointer rounded-2xl border p-5 ${
                      isSelected
                        ? 'border-[#0A0A0B] bg-white shadow-md ring-1 ring-[#0A0A0B]'
                        : 'border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-md bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-[#E30613]">
                        {job.department}
                      </span>
                      <span className="text-[11px] font-medium text-neutral-500">
                        {job.experience}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold text-[#0A0A0B]">
                      {job.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-neutral-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-neutral-400" />
                        {job.type}
                      </span>
                    </div>

                    {/* HR Portal Share Links */}
                    <div
                      className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-[11px] font-semibold text-neutral-500">
                        HR Portal Link:
                      </span>
                      {['linkedin', 'naukri'].map((src) => {
                        const isCopied = copiedKey === `${job.id}:${src}`;
                        return (
                          <button
                            key={src}
                            type="button"
                            onClick={() => handleCopyPortalLink(job.id, src)}
                            className="inline-flex items-center gap-1 rounded border border-neutral-200 bg-[#F7F8FA] px-2 py-1 text-[11px] font-semibold text-neutral-700 hover:border-[#0A0A0B] hover:text-[#0A0A0B]"
                          >
                            <Copy className="h-3 w-3" />
                            {isCopied
                              ? 'Copied!'
                              : src === 'linkedin'
                                ? 'LinkedIn URL'
                                : 'Naukri URL'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {filteredJobs.length === 0 && (
                <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                  No matching openings found. Clear filters to view all roles.
                </div>
              )}
            </div>
          </div>

          {/* Right: Selected Job Details & Application Form */}
          <div className="space-y-6 lg:col-span-7">
            {selectedJob && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 pb-5">
                  <div>
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                      {selectedJob.department}
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#0A0A0B]">
                      {selectedJob.title}
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-neutral-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#E30613]" />
                        {selectedJob.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#E30613]" />
                        {selectedJob.shift}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#0A0A0B]">
                    {selectedJob.experience}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-neutral-700">
                  {selectedJob.summary}
                </p>

                {selectedJob.requirements?.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-xs font-bold tracking-wider text-neutral-500 uppercase">
                      Key Requirements
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs text-neutral-700">
                      {selectedJob.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Application Form */}
                <div className="mt-8 border-t border-neutral-200 pt-6">
                  {applicationResult ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                      <div className="mx-auto inline-flex rounded-full bg-emerald-100 p-3 text-emerald-700">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[#0A0A0B]">
                        Application Submitted Successfully
                      </h3>
                      <p className="mt-1.5 text-sm text-neutral-700">
                        Thank you, <span className="font-semibold">{applicationResult.fullName}</span>. Your application for{' '}
                        <span className="font-semibold">{applicationResult.jobTitle}</span>{' '}
                        (via {applicationResult.sourcePortal}) has been received by ISMARTU HR.
                      </p>
                      <p className="mt-2 font-mono text-xs text-neutral-600">
                        Application Reference: {applicationResult.id}
                      </p>
                      <button
                        type="button"
                        onClick={() => setApplicationResult(null)}
                        className="mt-5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0B] hover:bg-neutral-50"
                      >
                        Apply for Another Role
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-[#0A0A0B]">
                          Apply for this Position
                        </h3>
                        <span className="text-xs text-neutral-500">
                          Source: <strong className="text-[#0A0A0B]">{form.sourcePortal}</strong>
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                            placeholder="Rahul Sharma"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="rahul@email.com"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+91 98XXXXXXXX"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Current City
                          </label>
                          <input
                            type="text"
                            value={form.currentLocation}
                            onChange={(e) =>
                              setForm({ ...form, currentLocation: e.target.value })
                            }
                            placeholder="Noida / Delhi NCR"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-4">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Experience
                          </label>
                          <input
                            type="text"
                            value={form.experienceYears}
                            onChange={(e) =>
                              setForm({ ...form, experienceYears: e.target.value })
                            }
                            placeholder="3.5 Years"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Current CTC
                          </label>
                          <input
                            type="text"
                            value={form.currentCtc}
                            onChange={(e) => setForm({ ...form, currentCtc: e.target.value })}
                            placeholder="6.5 LPA"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Expected CTC
                          </label>
                          <input
                            type="text"
                            value={form.expectedCtc}
                            onChange={(e) =>
                              setForm({ ...form, expectedCtc: e.target.value })
                            }
                            placeholder="8.5 LPA"
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Notice Period
                          </label>
                          <select
                            value={form.noticePeriod}
                            onChange={(e) =>
                              setForm({ ...form, noticePeriod: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          >
                            <option>Immediate</option>
                            <option>15 Days</option>
                            <option>30 Days</option>
                            <option>60 Days</option>
                            <option>90 Days</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            Application Source
                          </label>
                          <select
                            value={form.sourcePortal}
                            onChange={(e) =>
                              setForm({ ...form, sourcePortal: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          >
                            {PORTAL_SOURCES.map((src) => (
                              <option key={src.key} value={src.label}>
                                {src.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 uppercase">
                            LinkedIn / Portfolio URL
                          </label>
                          <input
                            type="url"
                            value={form.linkedinUrl}
                            onChange={(e) =>
                              setForm({ ...form, linkedinUrl: e.target.value })
                            }
                            placeholder="https://linkedin.com/in/..."
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 uppercase">
                          Upload Resume (PDF / DOC / DOCX, max 5MB)
                        </label>
                        <label className="mt-1 flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-neutral-300 bg-[#F7F8FA] px-4 py-3 text-xs text-neutral-600 hover:border-[#0A0A0B]">
                          <span className="inline-flex items-center gap-2">
                            <FileUp className="h-4 w-4 text-[#E30613]" />
                            {resumeFile ? resumeFile.name : 'Choose resume file...'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 uppercase">
                          Brief Note / Relevant Experience
                        </label>
                        <textarea
                          rows={3}
                          value={form.coverNote}
                          onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                          placeholder="Highlight your SMT, Assembly, Quality, or R&D experience..."
                          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                        />
                      </div>

                      {submitError && (
                        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                          {submitError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E30613] disabled:opacity-60 sm:w-auto"
                      >
                        {submitting ? 'Submitting Application...' : 'Submit Job Application'}
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* HR: Post New Job Modal */}
      {showPostModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowPostModal(false);
            }}
          >
            <div className="animate-modal-in flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 px-6 py-4">
                <h3 className="text-base font-bold text-[#0A0A0B]">
                  HR: Post a New Job Opening
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreateJob} className="flex flex-1 flex-col space-y-4 overflow-y-auto overscroll-contain px-6 py-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  placeholder="e.g. Production Engineer - SMT"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase">
                    Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.department}
                    onChange={(e) =>
                      setNewJob({ ...newJob, department: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={newJob.experience}
                    onChange={(e) =>
                      setNewJob({ ...newJob, experience: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase">
                    Shift
                  </label>
                  <input
                    type="text"
                    value={newJob.shift}
                    onChange={(e) => setNewJob({ ...newJob, shift: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase">
                  Role Summary *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newJob.summary}
                  onChange={(e) => setNewJob({ ...newJob, summary: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase">
                  Requirements (one per line)
                </label>
                <textarea
                  rows={3}
                  value={newJob.requirements}
                  onChange={(e) =>
                    setNewJob({ ...newJob, requirements: e.target.value })
                  }
                  placeholder="B.Tech in Electronics&#10;3+ years in SMT lines"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-[#0A0A0B] focus:outline-none"
                />
              </div>

              {postJobError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {postJobError}
                </p>
              )}

              <div className="flex justify-end gap-2 border-t border-neutral-200 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={postingJob}
                  className="rounded-lg bg-[#0A0A0B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E30613] disabled:opacity-60"
                >
                  {postingJob ? 'Publishing...' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body,
        )}
    </div>
  );
}
