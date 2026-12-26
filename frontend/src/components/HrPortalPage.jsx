import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  Users,
} from 'lucide-react';

const ATS_STAGES = ['New', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

const STAGE_STYLES = {
  New: 'bg-blue-50 text-blue-700 border-blue-200',
  Screening: 'bg-amber-50 text-amber-800 border-amber-200',
  Interview: 'bg-purple-50 text-purple-700 border-purple-200',
  Offer: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Hired: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rejected: 'bg-neutral-100 text-neutral-600 border-neutral-200',
};

const INITIAL_JOB_FORM = {
  title: '',
  department: '',
  location: 'Noida (D-198 / D-199, Sector 63)',
  type: 'Full-Time · On-Roll',
  experience: '',
  shift: 'Day Shift (8:00 AM – 5:00 PM)',
  summary: '',
  requirements: '',
};

const DEPARTMENTS = [
  'SMT & Production',
  'Quality & Reliability',
  'Assembly Operations',
  'Supply Chain & Warehouse',
  'Human Resources',
  'IT & Enterprise Apps',
  'Engineering & R&D',
];

export default function HrPortalPage({ onBackHome, onOpenPublicCareers }) {
  const apiBase = import.meta.env.VITE_API_URL || '';

  const [activeTab, setActiveTab] = useState('post');
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendOffline, setBackendOffline] = useState(false);

  const [jobForm, setJobForm] = useState(INITIAL_JOB_FORM);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState('');
  const [postedJob, setPostedJob] = useState(null);

  const [jobSearch, setJobSearch] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const [appSearch, setAppSearch] = useState('');
  const [appJobFilter, setAppJobFilter] = useState('All');
  const [appStageFilter, setAppStageFilter] = useState('All');
  const [appPage, setAppPage] = useState(1);
  const [noteDrafts, setNoteDrafts] = useState({});
  const [updatingAtsId, setUpdatingAtsId] = useState('');
  const [xhrStatus, setXhrStatus] = useState(null);
  const [retryingId, setRetryingId] = useState('');

  const fetchPortalData = useCallback(async () => {
    const [jobsRes, appsRes, xhrRes] = await Promise.all([
      fetch(`${apiBase}/api/jobs`),
      fetch(`${apiBase}/api/applications`),
      fetch(`${apiBase}/api/integrations/xhr/status`),
    ]);
    if (!jobsRes.ok || !appsRes.ok) {
      throw new Error('Backend unavailable');
    }
    const [jobsData, appsData, xhrData] = await Promise.all([
      jobsRes.json(),
      appsRes.json(),
      xhrRes.ok ? xhrRes.json() : Promise.resolve(null),
    ]);
    return {
      jobs: Array.isArray(jobsData.items) ? jobsData.items : [],
      applications: Array.isArray(appsData.items) ? appsData.items : [],
      xhrStatus: xhrData,
    };
  }, [apiBase]);

  const loadPortalData = async () => {
    setLoading(true);
    try {
      const data = await fetchPortalData();
      setJobs(data.jobs);
      setApplications(data.applications);
      setXhrStatus(data.xhrStatus);
      setBackendOffline(false);
    } catch {
      setBackendOffline(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchPortalData()
      .then((data) => {
        if (!active) return;
        setJobs(data.jobs);
        setApplications(data.applications);
        setXhrStatus(data.xhrStatus);
        setBackendOffline(false);
      })
      .catch(() => {
        if (active) setBackendOffline(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchPortalData]);

  const filteredJobs = useMemo(() => {
    const q = jobSearch.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q),
    );
  }, [jobs, jobSearch]);

  const stageCounts = useMemo(() => {
    const counts = ATS_STAGES.reduce((acc, stage) => {
      acc[stage] = 0;
      return acc;
    }, {});
    for (const app of applications) {
      const st = app.ats?.stage || 'New';
      if (counts[st] !== undefined) counts[st] += 1;
    }
    return counts;
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const q = appSearch.trim().toLowerCase();
    return applications.filter((app) => {
      if (appJobFilter !== 'All' && app.jobId !== appJobFilter) {
        return false;
      }
      if (appStageFilter !== 'All' && (app.ats?.stage || 'New') !== appStageFilter) {
        return false;
      }
      if (!q) return true;
      return (
        app.fullName.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        (app.jobTitle || '').toLowerCase().includes(q) ||
        (app.sourcePortal || '').toLowerCase().includes(q)
      );
    });
  }, [applications, appSearch, appJobFilter, appStageFilter]);

  const APPS_PER_PAGE = 20;
  const totalAppPages = Math.max(1, Math.ceil(filteredApplications.length / APPS_PER_PAGE));
  const safeAppPage = Math.min(appPage, totalAppPages);
  const pagedApplications = useMemo(() => {
    const start = (safeAppPage - 1) * APPS_PER_PAGE;
    return filteredApplications.slice(start, start + APPS_PER_PAGE);
  }, [filteredApplications, safeAppPage]);

  const uniqueDepartmentsCount = useMemo(
    () => new Set(jobs.map((j) => j.department).filter(Boolean)).size,
    [jobs],
  );

  const handleCopyJobLink = async (jobId, source = '') => {
    const url = new URL(`${window.location.origin}/careers`);
    url.searchParams.set('job', jobId);
    if (source) url.searchParams.set('source', source);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedId(`${jobId}:${source}`);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setPostError('');
    setPostedJob(null);
    setPosting(true);

    try {
      const res = await fetch(`${apiBase}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to publish job opening.');
      }

      setJobs((prev) => [data.job, ...prev]);
      setPostedJob(data.job);
      setJobForm(INITIAL_JOB_FORM);
    } catch (err) {
      setPostError(
        err.message ||
          'Unable to publish job. Make sure the backend server is running on port 5000.',
      );
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    setDeletingId(jobId);
    try {
      const res = await fetch(`${apiBase}/api/jobs/${encodeURIComponent(jobId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setJobs((prev) => prev.filter((job) => job.id !== jobId));
      }
    } finally {
      setDeletingId('');
    }
  };

  const handleRetryXhrSync = async (applicationId) => {
    setRetryingId(applicationId);
    try {
      const res = await fetch(
        `${apiBase}/api/integrations/xhr/retry/${encodeURIComponent(applicationId)}`,
        { method: 'POST' },
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.application) {
        setApplications((prev) =>
          prev.map((app) => (app.id === applicationId ? data.application : app)),
        );
      }
    } finally {
      setRetryingId('');
    }
  };

  const handleUpdateAts = async (applicationId, payload) => {
    setUpdatingAtsId(applicationId);
    try {
      const res = await fetch(
        `${apiBase}/api/applications/${encodeURIComponent(applicationId)}/ats`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.application) {
        setApplications((prev) =>
          prev.map((app) => (app.id === applicationId ? data.application : app)),
        );
        if (payload.note) {
          setNoteDrafts((prev) => ({ ...prev, [applicationId]: '' }));
        }
      }
    } finally {
      setUpdatingAtsId('');
    }
  };

  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      {/* HR Portal Hero Banner */}
      <section className="bg-[#0A0A0B] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>

            <button
              type="button"
              onClick={onOpenPublicCareers}
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E30613] hover:bg-[#E30613]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Careers Page
            </button>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
                HR Recruitment Console
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                ISMARTU HR Career Portal
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-neutral-400 sm:text-base">
                Publish new job openings, generate portal-tracked share links (LinkedIn, Naukri,
                Indeed), and review incoming candidate applications.
              </p>
            </div>

            {/* KPI Summary */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-3">
                <div className="font-mono text-xs text-neutral-400">Open Jobs</div>
                <div className="mt-1 text-2xl font-bold text-white">{jobs.length}</div>
              </div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-3">
                <div className="font-mono text-xs text-neutral-400">Applicants</div>
                <div className="mt-1 text-2xl font-bold text-white">{applications.length}</div>
              </div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-3">
                <div className="font-mono text-xs text-neutral-400">Departments</div>
                <div className="mt-1 text-2xl font-bold text-white">{uniqueDepartmentsCount}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {backendOffline && (
          <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <strong>Backend server is offline.</strong> Start the backend (`cd backend && npm run
            dev`) on port 5000 to publish, delete, or load live jobs and applications.
          </div>
        )}

        {!backendOffline && xhrStatus && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-xs text-neutral-700">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  xhrStatus.configured ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              <span className="font-semibold text-[#0A0A0B]">xHR Integration Engine:</span>
              {xhrStatus.configured ? (
                <span>Connected to {xhrStatus.baseUrl}</span>
              ) : (
                <span>
                  Ready — set <code className="font-mono text-[#E30613]">XHR_API_BASE_URL</code> in{' '}
                  <code className="font-mono">backend/.env</code> to enable live sync with{' '}
                  <strong>xhr.ismartux.com</strong>
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-500">
              <span>Synced: {xhrStatus.summary?.synced || 0}</span>
              <span>Pending: {xhrStatus.summary?.pending || 0}</span>
              <span>Failed: {xhrStatus.summary?.failed || 0}</span>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('post')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'post'
                ? 'bg-[#0A0A0B] text-white'
                : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <Plus className="h-4 w-4" />
            Post New Job
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'manage'
                ? 'bg-[#0A0A0B] text-white'
                : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <Briefcase className="h-4 w-4" />
            Manage Openings ({jobs.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('applications')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'applications'
                ? 'bg-[#0A0A0B] text-white'
                : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <Users className="h-4 w-4" />
            ATS Pipeline ({applications.length})
          </button>
        </div>

        {/* Tab 1: Post New Job */}
        {activeTab === 'post' && (
          <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#0A0A0B]">Publish a New Job Opening</h2>
            <p className="mt-1 text-sm text-neutral-600">
              Jobs published here immediately appear on the public{' '}
              <span className="font-mono text-xs text-[#E30613]">/careers</span> page.
            </p>

            {postedJob && (
              <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <div className="font-semibold">
                      Published: {postedJob.title} ({postedJob.department})
                    </div>
                    <div className="text-xs text-emerald-800">
                      Job ID: <span className="font-mono">{postedJob.id}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyJobLink(postedJob.id)}
                  className="inline-flex items-center gap-1.5 self-start rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 sm:self-auto"
                >
                  {copiedId === `${postedJob.id}:` ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied Link
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Apply Link
                    </>
                  )}
                </button>
              </div>
            )}

            {postError && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {postError}
              </div>
            )}

            <form onSubmit={handlePostJob} className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  placeholder="e.g. Senior SMT Maintenance Engineer"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Department *
                </label>
                <input
                  type="text"
                  list="hr-departments"
                  required
                  value={jobForm.department}
                  onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                  placeholder="Select or type department"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
                <datalist id="hr-departments">
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Plant / Location *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  placeholder="e.g. Noida (D-198 / D-199, Sector 63)"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Employment Type
                </label>
                <select
                  value={jobForm.type}
                  onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                >
                  <option value="Full-Time · On-Roll">Full-Time · On-Roll</option>
                  <option value="Full-Time · Contract">Full-Time · Contract</option>
                  <option value="Internship / Trainee">Internship / Trainee</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Experience Required
                </label>
                <input
                  type="text"
                  value={jobForm.experience}
                  onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                  placeholder="e.g. 2–5 Years"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Shift Timing
                </label>
                <input
                  type="text"
                  value={jobForm.shift}
                  onChange={(e) => setJobForm({ ...jobForm, shift: e.target.value })}
                  placeholder="e.g. Day Shift (8:00 AM – 5:00 PM)"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Role Summary *
                </label>
                <textarea
                  required
                  rows={3}
                  value={jobForm.summary}
                  onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })}
                  placeholder="Describe key responsibilities, line ownership, and KPIs..."
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wide text-neutral-700 uppercase">
                  Key Requirements (one per line)
                </label>
                <textarea
                  rows={4}
                  value={jobForm.requirements}
                  onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                  placeholder={
                    'B.Tech / Diploma in Electronics or Mechanical Engineering\nHands-on experience with Yamaha / Fuji SMT machines\nKnowledge of ESD S20.20 and 7S standards'
                  }
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => {
                    setJobForm(INITIAL_JOB_FORM);
                    setPostError('');
                  }}
                  className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={posting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c20510] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  {posting ? 'Publishing...' : 'Publish Job Opening'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: Manage Openings */}
        {activeTab === 'manage' && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="relative max-w-md flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  placeholder="Search openings by title, department, or location..."
                  className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pr-4 pl-10 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={loadPortalData}
                className="self-start rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 sm:self-auto"
              >
                Refresh List
              </button>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                Loading job openings...
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                No job openings found.
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#E30613]/10 px-2.5 py-0.5 text-xs font-semibold text-[#E30613]">
                          {job.department}
                        </span>
                        {job.xhrRequisitionId && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                            xHR: {job.xhrRequisitionId}
                          </span>
                        )}
                        <span className="font-mono text-xs text-neutral-400">{job.id}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0A0A0B]">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-neutral-400" />
                          {job.experience}
                        </span>
                        <span>{job.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyJobLink(job.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
                      >
                        {copiedId === `${job.id}:` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        Direct Link
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyJobLink(job.id, 'linkedin')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
                      >
                        {copiedId === `${job.id}:linkedin` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        LinkedIn Link
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === job.id}
                        onClick={() => handleDeleteJob(job.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {deletingId === job.id ? 'Closing...' : 'Close Job'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: ATS Pipeline & Candidate Applications */}
        {activeTab === 'applications' && (
          <div className="mt-6 space-y-4">
            {/* ATS Stage Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setAppStageFilter('All');
                  setAppPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  appStageFilter === 'All'
                    ? 'bg-[#0A0A0B] text-white'
                    : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
                }`}
              >
                All ({applications.length})
              </button>
              {ATS_STAGES.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => {
                    setAppStageFilter(stage);
                    setAppPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    appStageFilter === stage
                      ? 'bg-[#E30613] text-white'
                      : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {stage} ({stageCounts[stage] || 0})
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                <div className="relative max-w-md flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={appSearch}
                    onChange={(e) => {
                      setAppSearch(e.target.value);
                      setAppPage(1);
                    }}
                    placeholder="Search candidate name, email, role, or portal..."
                    className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pr-4 pl-10 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                  />
                </div>
                <select
                  value={appJobFilter}
                  onChange={(e) => {
                    setAppJobFilter(e.target.value);
                    setAppPage(1);
                  }}
                  className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
                >
                  <option value="All">All Job Roles</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={loadPortalData}
                className="self-start rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 sm:self-auto"
              >
                Refresh Applicants
              </button>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                Loading applications...
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                No candidate applications found for this filter.
              </div>
            ) : (
              <div className="grid gap-4">
                {pagedApplications.map((app) => {
                  const stage = app.ats?.stage || 'New';
                  const rating = app.ats?.rating || 0;
                  const notes = Array.isArray(app.ats?.notes) ? app.ats.notes : [];

                  return (
                    <div
                      key={app.id}
                      className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[#E30613]">
                              {app.id}
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${
                                STAGE_STYLES[stage] || STAGE_STYLES.New
                              }`}
                            >
                              {stage}
                            </span>
                            <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700">
                              {app.sourcePortal || 'Company Career Page'}
                            </span>
                            {app.xhrSync?.status === 'synced' ? (
                              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                                xHR Synced
                                {app.xhrSync.xhrCandidateId ? ` (${app.xhrSync.xhrCandidateId})` : ''}
                              </span>
                            ) : app.xhrSync?.status === 'failed' ? (
                              <span
                                title={app.xhrSync.lastError || 'Sync failed'}
                                className="rounded-md bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700"
                              >
                                xHR Sync Failed
                              </span>
                            ) : (
                              <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
                                xHR{' '}
                                {app.xhrSync?.status === 'unconfigured'
                                  ? 'Awaiting Config'
                                  : 'Pending'}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-lg font-bold text-[#0A0A0B]">{app.fullName}</h3>
                          <p className="text-sm font-medium text-neutral-700">
                            Applied for: <span className="text-[#0A0A0B]">{app.jobTitle}</span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label="ATS Stage"
                            disabled={updatingAtsId === app.id}
                            value={stage}
                            onChange={(e) => handleUpdateAts(app.id, { stage: e.target.value })}
                            className="rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-xs font-semibold text-neutral-800 focus:border-[#E30613] focus:outline-none"
                          >
                            {ATS_STAGES.map((s) => (
                              <option key={s} value={s}>
                                Stage: {s}
                              </option>
                            ))}
                          </select>

                          {app.xhrSync?.status !== 'synced' && (
                            <button
                              type="button"
                              disabled={retryingId === app.id}
                              onClick={() => handleRetryXhrSync(app.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 disabled:opacity-50"
                            >
                              <RefreshCw
                                className={`h-3.5 w-3.5 ${
                                  retryingId === app.id ? 'animate-spin' : ''
                                }`}
                              />
                              {retryingId === app.id ? 'Syncing...' : 'Sync to xHR'}
                            </button>
                          )}
                          {app.resumeFile?.storedName && (
                            <a
                              href={`${apiBase}/api/applications/resume/${encodeURIComponent(
                                app.resumeFile.storedName,
                              )}`}
                              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0A0A0B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E30613]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Resume ({app.resumeFile.originalName})
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-600">
                        <a
                          href={`mailto:${app.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#E30613]"
                        >
                          <Mail className="h-3.5 w-3.5 text-neutral-400" />
                          {app.email}
                        </a>
                        <a
                          href={`tel:${app.phone}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#E30613]"
                        >
                          <Phone className="h-3.5 w-3.5 text-neutral-400" />
                          {app.phone}
                        </a>
                        {app.currentLocation && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                            {app.currentLocation}
                          </span>
                        )}
                        {app.experienceYears && <span>Exp: {app.experienceYears} yrs</span>}
                        {app.noticePeriod && <span>Notice: {app.noticePeriod}</span>}
                        {(app.currentCtc || app.expectedCtc) && (
                          <span>
                            CTC: {app.currentCtc || '—'} → {app.expectedCtc || '—'}
                          </span>
                        )}

                        {/* ATS Star Rating */}
                        <div className="inline-flex items-center gap-1">
                          <span className="text-neutral-500">Rating:</span>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              aria-label={`Rate ${star} stars`}
                              onClick={() => handleUpdateAts(app.id, { rating: star })}
                              className="p-0.5 text-amber-400 hover:scale-110"
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${
                                  star <= rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {app.coverNote && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-700">
                          <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400" />
                          <span>{app.coverNote}</span>
                        </div>
                      )}

                      {/* ATS HR Notes */}
                      <div className="mt-3 border-t border-neutral-100 pt-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={noteDrafts[app.id] || ''}
                            onChange={(e) =>
                              setNoteDrafts((prev) => ({ ...prev, [app.id]: e.target.value }))
                            }
                            placeholder="Add HR screening / interview note..."
                            className="flex-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs text-neutral-800 focus:border-[#E30613] focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={
                              updatingAtsId === app.id || !(noteDrafts[app.id] || '').trim()
                            }
                            onClick={() =>
                              handleUpdateAts(app.id, { note: noteDrafts[app.id] })
                            }
                            className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#E30613] disabled:opacity-40"
                          >
                            Add Note
                          </button>
                        </div>

                        {notes.length > 0 && (
                          <ul className="mt-2 space-y-1">
                            {notes.slice(0, 3).map((n, idx) => (
                              <li
                                key={`${app.id}-note-${idx}`}
                                className="flex items-center justify-between gap-2 text-xs text-neutral-600"
                              >
                                <span>• {n.text}</span>
                                <span className="shrink-0 font-mono text-[10px] text-neutral-400">
                                  {new Date(n.createdAt).toLocaleDateString()}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Pagination */}
                {totalAppPages > 1 && (
                  <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-xs text-neutral-600">
                    <span>
                      Page <strong>{safeAppPage}</strong> of <strong>{totalAppPages}</strong> (
                      {filteredApplications.length} applicants)
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={safeAppPage <= 1}
                        onClick={() => setAppPage((p) => Math.max(1, p - 1))}
                        className="rounded-lg border border-neutral-300 px-3 py-1.5 font-semibold hover:bg-neutral-100 disabled:opacity-40"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={safeAppPage >= totalAppPages}
                        onClick={() => setAppPage((p) => Math.min(totalAppPages, p + 1))}
                        className="rounded-lg border border-neutral-300 px-3 py-1.5 font-semibold hover:bg-neutral-100 disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
