import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

const stats = [
  {
    value: '2017',
    label: 'Manufacturing Setup in India',
    detail: 'First Noida facility & SMT line launch',
  },
  {
    value: '4',
    label: 'India Manufacturing Centers',
    detail: 'High-volume SMT & cleanroom assembly campuses',
  },
  {
    value: '4',
    label: 'R&D Centres',
    detail: 'Product engineering, RF & acoustic testing',
  },
  {
    value: '6',
    label: 'Manufacturing Centers Across',
    detail: 'Integrated Glocal production footprint',
  },
];

function CountUpValue({ value, delay = 0 }) {
  const ref = useRef(null);
  const parsed = Number.parseInt(value, 10);
  const isNumeric = Number.isFinite(parsed) && String(parsed) === String(value).trim();
  const shouldAnimate =
    isNumeric &&
    typeof window !== 'undefined' &&
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!shouldAnimate) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let timeoutId = 0;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;
      const duration = parsed >= 100 ? 1100 : 750;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(eased * parsed);
        setDisplay(String(current));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          if (delay > 0) {
            timeoutId = window.setTimeout(startAnimation, delay);
          } else {
            startAnimation();
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, parsed, shouldAnimate, delay]);

  return (
    <span ref={ref} aria-label={value}>
      {shouldAnimate ? display : value}
    </span>
  );
}

export default function StatsBand() {
  return (
    <section
      aria-label="Key manufacturing and R&D metrics"
      className="border-y border-white/12 bg-[#0A0A0B] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-px border-x border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => {
            const indexTag = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={item.label}
                className="group relative bg-[#0A0A0B] p-7 transition-colors duration-300 hover:bg-[#111113] sm:p-8 lg:px-8 lg:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#E30613] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <Reveal delay={idx * 80} y={12}>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-neutral-400 transition-colors duration-300 group-hover:text-white">
                      {indexTag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[#E30613] transition-transform duration-300 group-hover:scale-125"
                    />
                  </div>

                  <div className="mt-6 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums sm:text-6xl lg:text-[3.75rem] lg:leading-none">
                    <CountUpValue value={item.value} delay={idx * 80} />
                  </div>

                  <div className="mt-4 text-sm font-semibold tracking-tight text-neutral-100">
                    {item.label}
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                    {item.detail}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
