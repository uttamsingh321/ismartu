import { useState } from 'react';
import { Send, CheckCircle2, Mail, MapPin, Building2 } from 'lucide-react';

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
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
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
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Whether you are launching a new smartphone series, TWS audio line,
              speaker range, or smart TV SKU, our engineering team is ready to
              discuss capacity, tooling, and timelines.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="rounded-lg bg-neutral-100 p-2.5 text-[#0A0A0B]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0A0A0B]">
                    Business &amp; OEM Partnerships
                  </p>
                  <p className="text-sm text-neutral-600">
                    Dedicated program managers for pilot &amp; mass production
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-lg bg-neutral-100 p-2.5 text-[#0A0A0B]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0A0A0B]">
                    Direct Contact
                  </p>
                  <p className="text-sm text-neutral-600">
                    business@ismartu.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-lg bg-neutral-100 p-2.5 text-[#0A0A0B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0A0A0B]">
                    Manufacturing Hubs
                  </p>
                  <p className="text-sm text-neutral-600">
                    High-volume SMT &amp; cleanroom assembly campuses
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-8">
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
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase">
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
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase">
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
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase">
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
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase">
                        Product Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:outline-none"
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
                    <label className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase">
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
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0A0A0B] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30613] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? 'Submitting...' : 'Submit Manufacturing Inquiry'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
