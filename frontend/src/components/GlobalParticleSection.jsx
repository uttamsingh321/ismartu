import { ArrowRight, Globe2 } from 'lucide-react';
import ParticleGlobeCanvas from './ParticleGlobeCanvas';

export default function GlobalParticleSection({ onNavigateInnovation, onNavigatePage }) {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#050507] py-20 text-white sm:py-24">
      {/* Ambient Golden Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(245, 196, 81, 0.16), transparent 50%), radial-gradient(circle at 20% 75%, rgba(227, 6, 19, 0.08), transparent 44%)',
        }}
      />

      {/* Interactive Three.js + WebGL Golden Particle Globe & Volumetric Waves */}
      <ParticleGlobeCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
            <Globe2 className="h-3.5 w-3.5" />
            Glocal Footprint · Noida to Global Markets
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Interactive{' '}
            <span className="bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] bg-clip-text text-transparent">
              Connected Ecosystem
            </span>
            <span className="text-[#E30613]">.</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            From our 4 Noida manufacturing campuses and 2027 Chennai export hub to 18+ global
            partner brands, ISMARTU unifies SAP, MOM, and Industry 4.0 telemetry in real time.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateInnovation?.('digital-transformation')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#050507] transition-transform hover:scale-[1.02]"
            >
              Explore Digital Transformation
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage?.('about')}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-xs hover:border-[#F5C451]"
            >
              View Global Strategy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
