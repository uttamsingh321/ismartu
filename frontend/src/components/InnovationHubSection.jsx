import {
  ArrowRight,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  ShieldCheck,
} from 'lucide-react';
import { INNOVATION_HUB_PILLARS } from '../data/innovationHubData';

const PILLAR_ICONS = {
  'digital-transformation': Cpu,
  'research-and-development': FlaskConical,
  'design-and-prototyping': Compass,
  'manufacturing-and-assembly': Factory,
  'quality-and-performance': ShieldCheck,
};

const PILLAR_IMAGES = {
  'digital-transformation': { src: '/ismartu-images/image31.png', contain: false },
  'research-and-development': { src: '/ismartu-images/image59.png', contain: true },
  'design-and-prototyping': { src: '/ismartu-images/image65.png', contain: true },
  'manufacturing-and-assembly': { src: '/ismartu-images/image15.jpeg', contain: false },
  'quality-and-performance': { src: '/ismartu-images/image16.jpeg', contain: false },
};

export default function InnovationHubSection({ onNavigateInnovation }) {
  return (
    <section id="innovation-hub" className="bg-[#F7F8FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span
              className="inline-block h-2 w-2 bg-[#E30613]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
            />
            Innovation Hub
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
            Five Pillars of Engineering &amp; Smart Manufacturing.
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Explore how ISMARTU INDIA Private Limited connects Industry 4.0
            intelligence, R&amp;D, rapid prototyping, high-volume assembly, and
            zero-defect quality across our Noida campuses.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INNOVATION_HUB_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.slug] || Cpu;
            const media = PILLAR_IMAGES[pillar.slug];
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={pillar.slug}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:border-[#0A0A0B] hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-8 w-8 bg-[#E30613] transition-transform duration-200 group-hover:scale-110"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />

                {media && (
                  <div
                    className={`mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200/80 ${
                      media.contain ? 'bg-white p-3' : 'bg-neutral-100'
                    }`}
                  >
                    <img
                      src={media.src}
                      alt={pillar.title}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        media.contain ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="rounded-xl bg-[#0A0A0B] p-3 text-white transition-colors group-hover:bg-[#E30613]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="pr-4 font-mono text-xs font-bold tracking-widest text-neutral-400">
                    {indexLabel}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[11px] font-semibold tracking-wider text-[#E30613] uppercase">
                  {pillar.subtitle}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[#0A0A0B]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {pillar.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-neutral-100 pt-4 sm:grid-cols-3 sm:gap-2">
                  {pillar.metrics.map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase sm:truncate">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#0A0A0B] sm:truncate">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onNavigateInnovation?.(pillar.slug)}
                    className="inline-flex w-full items-center justify-between gap-2 rounded-xl bg-[#0A0A0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30613]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
