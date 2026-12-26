import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Factory,
  Headphones,
  Layers,
  Network,
  Package,
  ShieldCheck,
  Smartphone,
  Speaker,
  Tv,
  Users,
  Warehouse,
  Workflow,
} from 'lucide-react';
import { DIGITAL_TRANSFORMATION_DATA } from '../data/innovationHubData';

const MOSAIC_ICONS = {
  smartphones: Smartphone,
  'tws-earbuds': Headphones,
  'smart-speakers': Speaker,
  'smart-tvs': Tv,
  'smt-pcba': Cpu,
  'reliability-testing': ShieldCheck,
};

const PILLAR_ICONS = {
  'erp-mes-xhr': Layers,
  'industry-4-iot': Network,
  'data-driven-bi': BarChart3,
  'digitized-npd': Workflow,
  'connected-warehousing': Warehouse,
  'upgraded-people-xhr': Users,
  'unified-collaboration': Building2,
};

export default function DigitalTransformationPage({
  onBackHome,
  onNavigateInnovation,
  onNavigateContact,
}) {
  const {
    hero,
    intro,
    productMosaic,
    transformationCards,
    digitalEvolutionPillars,
    roadAheadItems,
  } = DIGITAL_TRANSFORMATION_DATA;

  const [activeMosaicId, setActiveMosaicId] = useState(productMosaic[0]?.id ?? '');
  const [activePillarId, setActivePillarId] = useState(digitalEvolutionPillars[0]?.id ?? '');

  const activeMosaicItem =
    productMosaic.find((item) => item.id === activeMosaicId) ?? productMosaic[0];
  const activePillar =
    digitalEvolutionPillars.find((pillar) => pillar.id === activePillarId) ??
    digitalEvolutionPillars[0];

  const ActiveMosaicIcon = MOSAIC_ICONS[activeMosaicItem?.id] ?? Factory;
  const ActivePillarIcon = PILLAR_ICONS[activePillar?.id] ?? Layers;

  return (
    <div className="animate-fade-up bg-neutral-50 pb-20 text-[#0A0A0B]">
      {/* (1) Dark #0A0A0B Hero */}
      <section className="relative overflow-hidden bg-[#0A0A0B] py-16 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(227, 6, 19, 0.35), transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onBackHome?.()}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="mt-7 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
              {hero.eyebrow}
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Digital Transformation.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
              {hero.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
              >
                <div className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-medium text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* (2) Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3.5 text-xs font-medium text-neutral-500 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onBackHome?.()}
            className="transition-colors hover:text-[#0A0A0B]"
          >
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onNavigateInnovation?.()}
            className="transition-colors hover:text-[#0A0A0B]"
          >
            Innovation Hub
          </button>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
          <span className="font-semibold text-[#E30613]" aria-current="page">
            Digital Transformation
          </span>
        </div>
      </nav>

      {/* (3) Intro + Interactive 6-Tile Product/Line Mosaic */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Intro Copy & Plant Footprint */}
          <div className="min-w-0 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
              {intro.eyebrow}
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A0A0B] sm:text-3xl">
              {intro.title}
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-neutral-800">
              {intro.lead}
            </p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {intro.plantFootprint.map((plant) => (
                <div
                  key={plant.code}
                  className="flex min-w-0 items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs"
                >
                  <span className="inline-flex shrink-0 items-center rounded-md bg-[#0A0A0B] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {plant.code}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#E30613]">{plant.area}</div>
                    <div className="mt-0.5 text-sm font-medium text-neutral-800">{plant.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 6-Tile Product/Line Mosaic */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                    Connected Product &amp; Line Mosaic
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#0A0A0B]">
                    Select a Line to Inspect Digital Integration
                  </h3>
                </div>
                <span className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-xs font-semibold text-neutral-600">
                  6 Active Lines
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {productMosaic.map((item) => {
                  const Icon = MOSAIC_ICONS[item.id] ?? Package;
                  const isSelected = item.id === activeMosaicItem?.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveMosaicId(item.id)}
                      aria-pressed={isSelected}
                      className={`group flex min-h-[132px] w-full min-w-0 flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-[#E30613] bg-[#0A0A0B] text-white shadow-md'
                          : 'border-neutral-200 bg-neutral-50 text-[#0A0A0B] hover:border-neutral-400 hover:bg-white'
                      }`}
                    >
                      <div className="flex w-full items-start justify-between gap-2">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isSelected
                              ? 'bg-[#E30613] text-white'
                              : 'bg-[#E30613]/10 text-[#E30613]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className={`min-w-0 text-right font-mono text-[10px] font-semibold tracking-wider break-words uppercase ${
                            isSelected ? 'text-neutral-300' : 'text-neutral-500'
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>

                      <div className="mt-4 w-full min-w-0">
                        <div className="text-sm font-bold leading-snug">{item.title}</div>
                        <div
                          className={`mt-1 text-xs font-medium ${
                            isSelected ? 'text-[#E30613]' : 'text-neutral-500'
                          }`}
                        >
                          {item.metric}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeMosaicItem && (
                <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613] text-white">
                        <ActiveMosaicIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#E30613] uppercase">
                          {activeMosaicItem.tag}
                        </div>
                        <h4 className="text-lg font-bold text-[#0A0A0B]">
                          {activeMosaicItem.title}
                        </h4>
                      </div>
                    </div>

                    <span className="rounded-lg border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-700">
                      {activeMosaicItem.plant}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {activeMosaicItem.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* (4) Dark #0A0A0B 'Digital Transformation at ISMARTU.' 6-Card Grid with #E30613 Corner Accents */}
      <section className="bg-[#0A0A0B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
              Core Capabilities
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Digital Transformation at ISMARTU.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
              Six foundational capabilities powering synchronized EMS execution, predictive
              reliability, and sustainable growth across our Noida campuses.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transformationCards.map((card, index) => (
              <article
                key={card.id}
                className="relative flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
              >
                {/* #E30613 Corner Accents */}
                <span
                  className="pointer-events-none absolute top-0 left-0 h-4 w-4 rounded-tl-2xl border-t-2 border-l-2 border-[#E30613]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 rounded-br-2xl border-r-2 border-b-2 border-[#E30613]"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 font-mono text-[11px] font-semibold tracking-wider text-[#E30613] uppercase">
                      {card.tag}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-neutral-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {card.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {card.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-neutral-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* (5) Interactive Tabbed 'Inside ISMARTU's Digital Evolution.' 7-Pillar Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
            7-Pillar Architecture
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0B] sm:text-4xl">
            Inside ISMARTU&rsquo;s Digital Evolution.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Explore the seven integrated digital pillars connecting enterprise planning, shop-floor
            telemetry, warehousing, and people operations.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-8">
          <div
            role="tablist"
            aria-label="Digital Evolution Pillars"
            className="flex flex-wrap gap-2 border-b border-neutral-200 pb-5"
          >
            {digitalEvolutionPillars.map((pillar, index) => {
              const isSelected = pillar.id === activePillar?.id;
              return (
                <button
                  key={pillar.id}
                  id={`pillar-tab-${pillar.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`inline-flex max-w-full items-center gap-2 rounded-xl px-4 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                    isSelected
                      ? 'bg-[#0A0A0B] text-white shadow-xs'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-[#0A0A0B]'
                  }`}
                >
                  <span
                    className={`shrink-0 font-mono text-[11px] ${
                      isSelected ? 'text-[#E30613]' : 'text-neutral-400'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span>{pillar.title}</span>
                </button>
              );
            })}
          </div>

          {activePillar && (
            <div
              id={`pillar-panel-${activePillar.id}`}
              role="tabpanel"
              aria-labelledby={`pillar-tab-${activePillar.id}`}
              className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="min-w-0 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                    <ActivePillarIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                      {activePillar.subtitle}
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A0A0B]">{activePillar.title}</h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {activePillar.description}
                </p>
              </div>

              <div className="min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 p-5 lg:col-span-5">
                <div className="font-mono text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                  Key Operational Outcomes
                </div>
                <ul className="mt-4 space-y-3">
                  {activePillar.keyOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm font-medium text-neutral-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* (6) 'The Road Ahead.' 6-Item Roadmap + 'Connect With Us.' CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
            Future Trajectory
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0B] sm:text-4xl">
            The Road Ahead.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Our phased digital roadmap advancing autonomous quality, digital twin simulation, and
            sustainable smart manufacturing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roadAheadItems.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="inline-flex items-center rounded-md bg-[#E30613]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#E30613]">
                  {item.phase}
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0A0A0B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-neutral-100 pt-3 text-xs font-semibold text-neutral-800">
                Target Impact: <span className="text-[#E30613]">{item.targetImpact}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Connect With Us CTA Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0A0A0B] p-6 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="min-w-0 max-w-xl flex-1">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              Partner With ISMARTU
            </div>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Ready to build at Industry 4.0 scale?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              Connect with our engineering and manufacturing teams to discuss EMS programs,
              digital traceability, and rapid NPI across our Noida campuses.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateContact?.()}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E30613] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#c80510] sm:w-auto"
          >
            Connect With Us.
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
}
