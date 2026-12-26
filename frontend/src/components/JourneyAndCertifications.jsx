import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import Reveal from './Reveal';

const SUPPLEMENTAL_CERTIFICATIONS = [
  {
    code: 'ISO 45001:2018',
    title: 'Occupational Health & Safety',
    description:
      'Proactive workplace safety governance, hazard prevention, and zero-incident shop-floor protocols.',
    tag: 'OH&S',
  },
  {
    code: '7S',
    title: 'Workplace Excellence & Discipline',
    description:
      'Sort, Set in Order, Shine, Standardize, Sustain, Safety, and Spirit across every Noida line.',
    tag: 'SHOP FLOOR',
  },
];

function getCertMeta(code = '') {
  const upper = code.toUpperCase();
  if (upper.includes('9001')) {
    return { Icon: ShieldCheck, tag: 'QMS', scope: 'End-to-End EMS & SMT' };
  }
  if (upper.includes('14001')) {
    return { Icon: Leaf, tag: 'EMS', scope: 'Sustainable Operations' };
  }
  if (upper.includes('45001')) {
    return { Icon: CheckCircle2, tag: 'OH&S', scope: 'Zero-Incident Governance' };
  }
  if (upper.includes('ESD') || upper.includes('S20.20')) {
    return { Icon: Zap, tag: 'ESD', scope: 'Cleanroom & Floor Control' };
  }
  if (upper.includes('7S')) {
    return { Icon: Sparkles, tag: '7S', scope: 'Visual Line Discipline' };
  }
  return { Icon: Award, tag: 'CERTIFIED', scope: 'Global Compliance' };
}

export default function JourneyAndCertifications({
  journey = [],
  certifications = [],
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeActiveIndex =
    journey.length > 0 ? Math.min(activeIndex, journey.length - 1) : 0;
  const activeMilestone = journey[safeActiveIndex];

  // Merge passed certifications with supplemental Bento standards (ISO 45001, 7S)
  // without duplicating if the API already provides them.
  const bentoCertifications = [
    ...certifications,
    ...SUPPLEMENTAL_CERTIFICATIONS.filter(
      (extra) =>
        !certifications.some((cert) =>
          cert.code?.toUpperCase().includes(extra.code.split(':')[0]),
        ),
    ),
  ];

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-neutral-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <div className="grid gap-8 border-b border-neutral-200 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              <span>01 / Journey in India &amp; Quality</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              Eight Years of Scaled Manufacturing &amp; Certified Quality.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              From our first SMT line in Noida in 2017 to four manufacturing
              campuses and our 2025 strategic Joint Venture with Dixon.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium text-neutral-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#F7F8FA] px-3 py-1 text-[#0A0A0B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E30613]" />
                2017–2024 NOIDA CAMPUSES
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#F7F8FA] px-3 py-1">
                4 FACILITIES · 1 STRATEGIC JV
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Timeline */}
        {journey.length > 0 && (
          <div className="mt-12">
            {/* Active Milestone Editorial Readout */}
            {activeMilestone && (
              <Reveal>
                <div className="mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:flex-row sm:items-center sm:p-7">
                  <div className="flex items-start gap-5">
                    <div className="hidden h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0A0A0B] font-mono text-white sm:flex">
                      <span className="text-[10px] tracking-widest text-neutral-400">
                        STEP
                      </span>
                      <span className="text-base font-bold text-[#E30613] tabular-nums">
                        {String(safeActiveIndex + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold tracking-tight text-[#E30613] tabular-nums">
                          {activeMilestone.year}
                        </span>
                        <span className="text-neutral-300">/</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0A0A0B]">
                          <MapPin className="h-3 w-3 text-[#E30613]" />
                          {activeMilestone.location}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0A0A0B] sm:text-xl">
                        {activeMilestone.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-600">
                        {activeMilestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Step Controls */}
                  <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
                    {journey.map((step, idx) => {
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={step.year}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Select milestone ${step.year}: ${step.title}`}
                          aria-pressed={isActive}
                          className={`cursor-pointer rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-all duration-200 ${
                            isActive
                              ? 'bg-[#0A0A0B] text-white shadow-sm'
                              : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-[#0A0A0B]'
                          }`}
                        >
                          {step.year}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Horizontal Timeline Rail + Interactive Cards */}
            <div className="relative">
              {/* Connecting Hairline Rule (Desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px bg-neutral-200 lg:block"
              />

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {journey.map((item, idx) => {
                  const isActive = idx === safeActiveIndex;
                  const isNoidaCampus = item.location
                    ?.toLowerCase()
                    .includes('noida');

                  return (
                    <Reveal key={item.year} delay={idx * 75} className="h-full">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        aria-pressed={isActive}
                        className={`card-lift group relative flex h-full w-full cursor-pointer flex-col rounded-xl border p-5 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-[#0A0A0B] bg-white shadow-md ring-1 ring-[#0A0A0B]/5'
                            : 'border-neutral-200 bg-[#F7F8FA] hover:border-neutral-400 hover:bg-white'
                        }`}
                      >
                        {/* Top Accent Bar */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 right-5 left-5 h-0.5 transition-all duration-300 ${
                            isActive
                              ? 'bg-[#E30613] opacity-100'
                              : 'bg-neutral-300 opacity-0 group-hover:opacity-60'
                          }`}
                        />

                        {/* Year & Index Row */}
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`font-mono text-2xl font-bold tracking-tight tabular-nums transition-colors ${
                              isActive
                                ? 'text-[#E30613]'
                                : 'text-[#0A0A0B] group-hover:text-[#E30613]'
                            }`}
                          >
                            {item.year}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-neutral-400 tabular-nums">
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                isActive
                                  ? 'bg-[#E30613]'
                                  : 'bg-neutral-300 group-hover:bg-neutral-400'
                              }`}
                            />
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mt-4 text-sm leading-snug font-bold text-[#0A0A0B]">
                          {item.title}
                        </h3>

                        {/* Location Badge */}
                        <div className="mt-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] font-medium ${
                              isActive
                                ? 'border-[#E30613]/25 bg-[#E30613]/[0.05] text-[#0A0A0B]'
                                : 'border-neutral-200/90 bg-white text-neutral-600'
                            }`}
                          >
                            <MapPin className="h-3 w-3 shrink-0 text-[#E30613]" />
                            <span className="truncate">{item.location}</span>
                          </span>
                        </div>

                        {/* Description */}
                        <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-600">
                          {item.description}
                        </p>

                        {/* Footer Tag */}
                        <div className="mt-4 flex w-full items-center justify-between border-t border-neutral-200/70 pt-3 font-mono text-[10px] font-semibold tracking-wider text-neutral-400 uppercase">
                          <span>
                            {isNoidaCampus ? 'Noida Campus' : 'Milestone'}
                          </span>
                          <ArrowUpRight
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isActive
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#E30613]'
                                : 'text-neutral-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0B]'
                            }`}
                          />
                        </div>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Bento Certifications Showcase */}
        <Reveal delay={120}>
          <div className="relative mt-16 overflow-hidden rounded-2xl border border-neutral-800 bg-[#0A0A0B] p-6 text-white sm:p-9">
            {/* Subtle Swiss Architectural Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            <div className="relative flex flex-col justify-between gap-4 border-b border-neutral-800 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase">
                  <span className="h-1.5 w-1.5 bg-[#E30613]" />
                  Quality &amp; Compliance Matrix
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  International Compliance &amp; Shop-Floor Standards
                </h3>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                  Together, We Can!
                </span>
                <span className="text-xs text-neutral-400">
                  Collaboration · Innovation · Win-win
                </span>
              </div>
            </div>

            {/* Bento Grid */}
            <div className="relative mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {bentoCertifications.map((cert, idx) => {
                const { Icon, tag, scope } = getCertMeta(cert.code);
                const isFeatured = idx < 2;

                return (
                  <div
                    key={cert.code}
                    className={`group relative flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#E30613]/60 hover:bg-neutral-900 hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] ${
                      isFeatured ? 'lg:col-span-3 sm:p-6' : 'lg:col-span-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-[#0A0A0B] text-[#E30613] transition-colors group-hover:border-[#E30613]/40">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-sm font-bold tracking-tight text-white sm:text-base">
                            {cert.code}
                          </span>
                        </div>
                        <span className="rounded-md border border-neutral-800 bg-[#0A0A0B] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-neutral-400 uppercase transition-colors group-hover:border-neutral-700 group-hover:text-neutral-200">
                          {cert.tag || tag}
                        </span>
                      </div>

                      <h4 className="mt-4 text-base font-bold tracking-tight text-neutral-100">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 sm:text-[13px]">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-neutral-800/80 pt-3 font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                      <span>{scope}</span>
                      <span className="inline-flex items-center gap-1 text-emerald-400/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        ACTIVE
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
