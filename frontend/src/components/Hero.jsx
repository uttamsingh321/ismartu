import { ArrowRight, CheckCircle2 } from 'lucide-react';
import OperationsShowcase from './OperationsShowcase';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f1f2_1px,transparent_1px),linear-gradient(to_bottom,#f1f1f2_1px,transparent_1px)] bg-[size:48px_48px] opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 shadow-xs">
              <span
                className="inline-block h-2.5 w-2.5 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              <span className="font-mono text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                Smart Electronics Manufacturing
              </span>
            </div>

            <h1
              className="animate-fade-up mt-6 text-4xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              style={{ animationDelay: '80ms' }}
            >
              Precision Scale for{' '}
              <span className="relative inline-block">
                Next-Gen
                <span className="animate-underline-in absolute -bottom-1 left-0 h-1.5 w-full bg-[#E30613]" />
              </span>{' '}
              Consumer Devices.
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              ISMARTU is a full-spectrum electronics manufacturing partner
              specializing in <strong className="font-semibold text-neutral-900">smartphones</strong>,{' '}
              <strong className="font-semibold text-neutral-900">TWS earbuds</strong>,{' '}
              <strong className="font-semibold text-neutral-900">wireless speakers</strong>, and{' '}
              <strong className="font-semibold text-neutral-900">smart TVs</strong>—delivering
              high-speed SMT assembly, acoustic &amp; RF calibration, and turnkey
              quality at global scale.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#c50510] hover:shadow-md"
              >
                Explore Product Lines
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-900 transition-all hover:-translate-y-0.5 hover:border-neutral-900 hover:bg-neutral-50"
              >
                About ISMARTU
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E30613]" />
                <span>High-Speed SMT &amp; PCBA</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E30613]" />
                <span>ISO-9001 Quality Systems</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E30613]" />
                <span>OEM / ODM Turnkey Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom ISMARTU Animated Operations Showcase */}
          <div
            className="animate-fade-up lg:col-span-6"
            style={{ animationDelay: '180ms' }}
          >
            <OperationsShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
