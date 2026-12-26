import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Factory,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { INNOVATION_HUB_PILLARS } from '../data/innovationHubData';

const PILLAR_ICONS = {
  'digital-transformation': Cpu,
  'research-and-development': FlaskConical,
  'design-and-prototyping': Layers,
  'manufacturing-and-assembly': Factory,
  'quality-and-performance': ShieldCheck,
};

function PillarIcon({ slug, className }) {
  const Icon = PILLAR_ICONS[slug] || Sparkles;
  return <Icon className={className} />;
}

export default function InnovationPillarPage({
  slug = '',
  onBackHome,
  onNavigateInnovation,
  onNavigateContact,
}) {
  const normalizedSlug = (slug || '').trim().toLowerCase();
  const activePillar =
    normalizedSlug && normalizedSlug !== 'hub'
      ? INNOVATION_HUB_PILLARS.find((pillar) => pillar.slug === normalizedSlug)
      : null;

  if (!activePillar) {
    return (
      <InnovationHubOverview
        onBackHome={onBackHome}
        onNavigateInnovation={onNavigateInnovation}
        onNavigateContact={onNavigateContact}
      />
    );
  }

  const activeIndex = INNOVATION_HUB_PILLARS.findIndex(
    (pillar) => pillar.slug === activePillar.slug,
  );
  const otherPillars = INNOVATION_HUB_PILLARS.filter(
    (pillar) => pillar.slug !== activePillar.slug,
  );

  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      {/* Hero & Breadcrumb */}
      <section className="relative overflow-hidden bg-[#0A0A0B] py-14 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(227, 6, 19, 0.35), transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-400"
          >
            <button
              type="button"
              onClick={() => onBackHome?.()}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateInnovation?.('hub')}
              className="transition-colors hover:text-white"
            >
              Innovation Hub
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <span className="text-neutral-200">{activePillar.title}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase sm:rounded-full">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#E30613]" aria-hidden="true" />
                <span>Pillar 0{activeIndex + 1} · {activePillar.subtitle}</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {activePillar.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                {activePillar.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateContact?.()}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl bg-[#E30613] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c20510]"
                >
                  Discuss EMS Capabilities
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateInnovation?.('hub')}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  All Innovation Pillars
                </button>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-[#E30613] shadow-2xl">
                <PillarIcon slug={activePillar.slug} className="h-12 w-12" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {activePillar.metrics.map((metric) => (
            <div
              key={metric.label}
              className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <div className="font-mono text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                {metric.label}
              </div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0B] lg:text-3xl">
                {metric.value}
              </div>
              <p className="mt-1.5 text-sm text-neutral-600">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            Core Capabilities
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0B] sm:text-3xl">
            Engineering &amp; Execution Depth
          </h2>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Standardized processes and specialized infrastructure supporting high-volume smart
            device manufacturing across Noida.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {activePillar.capabilities.map((capability, idx) => (
            <div
              key={capability}
              className="card-lift flex min-w-0 items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 font-mono text-sm font-bold text-[#E30613]">
                0{idx + 1}
              </div>
              <div className="min-w-0">
                <p className="text-base leading-relaxed font-medium text-neutral-900">
                  {capability}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights & Contact CTA */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              Operational Highlights
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#0A0A0B] sm:text-2xl">
              Built for Scale, Traceability &amp; Reliability
            </h3>
            <ul className="mt-6 space-y-4">
              {activePillar.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E30613]" />
                  <span className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-2xl bg-[#0A0A0B] p-6 text-white sm:p-8 lg:col-span-4">
            <div>
              <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                Start a Program
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                Explore {activePillar.title} with ISMARTU
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                Connect with our Noida engineering and EMS program teams to review capacity, NPI
                timelines, and quality certifications.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateContact?.()}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E30613] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c20510]"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Cross-Links to Other Pillars */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              Continue Exploring
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A0A0B]">
              Other Innovation Hub Pillars
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateInnovation?.('hub')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E30613] transition-colors hover:text-[#c20510]"
          >
            View Hub Overview
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {otherPillars.map((pillar) => (
            <button
              key={pillar.slug}
              type="button"
              onClick={() => onNavigateInnovation?.(pillar.slug)}
              className="card-lift group flex w-full min-w-0 flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 text-left shadow-xs hover:border-[#E30613]/40"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                  <PillarIcon slug={pillar.slug} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0A0A0B] group-hover:text-[#E30613]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-neutral-500">{pillar.subtitle}</p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                  {pillar.summary}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E30613]">
                Explore Pillar
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function InnovationHubOverview({ onBackHome, onNavigateInnovation, onNavigateContact }) {
  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      {/* Hub Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0B] py-14 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(227, 6, 19, 0.35), transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-400"
          >
            <button
              type="button"
              onClick={() => onBackHome?.()}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              Back to Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <span className="text-neutral-200">Innovation Hub</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase sm:rounded-full">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#E30613]" aria-hidden="true" />
              <span>ISMARTU INDIA PRIVATE LIMITED · /INNOVATION-HUB</span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              The ISMARTU Innovation Hub
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Five integrated pillars powering localized R&amp;D, rapid DFM prototyping, Industry
              4.0 digital transformation, high-volume SMT &amp; cleanroom assembly, and zero-defect
              quality across our four Noida campuses.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateContact?.()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E30613] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c20510]"
              >
                Connect with Engineering
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All 5 Clickable Pillar Cards */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            5 Innovation Pillars
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0B] sm:text-3xl">
            End-to-End Smart Manufacturing Capabilities
          </h2>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Select any pillar below to inspect its metrics, engineering capabilities, and shop-floor
            highlights.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INNOVATION_HUB_PILLARS.map((pillar, index) => (
            <button
              key={pillar.slug}
              type="button"
              onClick={() => onNavigateInnovation?.(pillar.slug)}
              className="card-lift group flex w-full min-w-0 flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 text-left shadow-xs hover:border-[#E30613]/40"
            >
              <div className="w-full min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                    <PillarIcon slug={pillar.slug} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-neutral-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#0A0A0B] group-hover:text-[#E30613]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{pillar.summary}</p>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-neutral-100 pt-4">
                  {pillar.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <div className="text-sm font-bold text-[#0A0A0B]">{metric.value}</div>
                      <div className="text-xs text-neutral-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E30613]">
                Explore {pillar.title}
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
