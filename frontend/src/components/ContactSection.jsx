import { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Mail,
  MapPin,
  Building2,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

const NOIDA_CAMPUSES = [
  {
    code: 'D-198',
    zone: 'Sector 63, Noida',
    focus: 'Founding SMT & Mobile Assembly',
  },
  {
    code: 'D-197',
    zone: 'Sector 63, Noida',
    focus: 'High-Volume EMS & PCBA',
  },
  {
    code: 'D-199',
    zone: 'Sector 63, Noida',
    focus: 'Multi-Line Smart Device Assembly',
  },
  {
    code: 'C-39',
    zone: 'Phase II, Noida',
    focus: '5G Smartphones & Smart TVs (25,000 m²)',
  },
  {
    code: 'HQ-142',
    zone: 'Advant IT Park, Sector-142, Noida',
    focus: 'Registered Office · Unit B-301, 3rd Flr, Tower B',
  },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [inquiryId, setInquiryId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    category: 'Smartphones & Mobile Devices',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const apiBase = import.meta.env.VITE_API_URL || '';

    try {
      const response = await fetch(`${apiBase}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status >= 500 && !data.error) {
          throw new Error(
            'Backend API is not reachable. Please start the backend server on port 5000.',
          );
        }
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setInquiryId(data.inquiry?.id || '');
      setSubmitted(true);
    } catch (err) {
      const msg =
        err?.message === 'Failed to fetch'
          ? 'Unable to reach the inquiry server. Make sure the backend is running on port 5000 and open the app via http://localhost:5173/.'
          : err?.message || 'Unable to reach the server. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-neutral-200 bg-neutral-50/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              OEM / ODM Inquiries
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
              Scale Your Next Hardware Line With ISMARTU.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600">
            Dedicated NPI, SMT, and cleanroom assembly programs for global OEM
            and ODM partners.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: #0A0A0B Dark Architectural Info Card */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-[#0A0A0B] p-7 text-white shadow-xl sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E30613]/15 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-neutral-400 uppercase">
                    Enterprise Desk · India
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    NPI Active
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-neutral-300">
                  Whether you are launching a smartphone series, TWS audio line,
                  speaker range, or smart TV SKU, our Noida engineering teams
                  support tooling, pilot runs, and mass production.
                </p>

                {/* Direct Contact Links */}
                <div className="mt-7 space-y-3">
                  <a
                    href="mailto:business@ismartu.com"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-[#E30613]/60 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E30613]/15 text-[#E30613]">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-neutral-400 uppercase">
                          OEM &amp; Business Desk
                        </p>
                        <p className="text-sm font-semibold text-white">
                          business@ismartu.com
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-wider text-neutral-400 uppercase">
                        Headquarters
                      </p>
                      <p className="text-sm font-medium text-neutral-200">
                        ISMARTU INDIA Private Limited · Noida, UP
                      </p>
                    </div>
                  </div>
                </div>

                {/* Noida Manufacturing Campuses */}
                <div className="mt-7">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                    <MapPin className="h-3.5 w-3.5 text-[#E30613]" />
                    Noida Manufacturing Campuses
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {NOIDA_CAMPUSES.map((campus) => (
                      <div
                        key={campus.code}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-white">
                            {campus.code}
                          </span>
                          <span className="font-mono text-[10px] text-neutral-400">
                            {campus.zone}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-neutral-400">
                          {campus.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-neutral-500" />
                  Typical response within 1 business day
                </span>
                <a
                  href="#process"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-white hover:text-[#E30613]"
                >
                  View EMS Process
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Crisp White / Neutral Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-emerald-100 p-3 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0A0A0B]">
                    Inquiry Received
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-neutral-600">
                    Thank you, {formData.name || 'Partner'}. Our manufacturing
                    team will review your requirements for{' '}
                    <span className="font-semibold text-neutral-900">
                      {formData.category}
                    </span>{' '}
                    and respond shortly.
                  </p>
                  {inquiryId && (
                    <p className="mt-2 font-mono text-xs text-neutral-500">
                      Reference ID: {inquiryId}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setInquiryId('');
                    }}
                    className="mt-6 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-neutral-100 pb-4">
                    <h3 className="text-lg font-bold text-[#0A0A0B]">
                      Project &amp; Capacity Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500">
                      Share your product category and volume targets to connect
                      with a dedicated program manager.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] font-semibold tracking-wider text-neutral-700 uppercase">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Alex Chen"
                        className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-900 transition-colors focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold tracking-wider text-neutral-700 uppercase">
                        Company Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Global Tech Co."
                        className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-900 transition-colors focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] font-semibold tracking-wider text-neutral-700 uppercase">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="alex@company.com"
                        className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-900 transition-colors focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold tracking-wider text-neutral-700 uppercase">
                        Product Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-900 transition-colors focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                      >
                        <option>Smartphones &amp; Mobile Devices</option>
                        <option>TWS Earbuds &amp; Wearables</option>
                        <option>Bluetooth &amp; Smart Speakers</option>
                        <option>Smart TVs &amp; Displays</option>
                        <option>Custom EMS / PCBA</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-semibold tracking-wider text-neutral-700 uppercase">
                      Project Details &amp; Target Volume
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your target device specs, monthly volume, and timeline..."
                      className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-900 transition-colors focus:border-[#0A0A0B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <span className="font-mono text-[11px] text-neutral-400">
                      NDA-ready engineering review
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30613] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {submitting
                        ? 'Submitting...'
                        : 'Submit Manufacturing Inquiry'}
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
