import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Cpu, Globe2, Layers, Lightbulb, Users } from 'lucide-react';
import ParticleGlobeCanvas from './ParticleGlobeCanvas';

const HERO_PILLARS = [
  {
    id: 'innovation',
    title: 'Innovation Driven',
    subtitle: 'AI, MES & Industry 4.0',
    icon: Lightbulb,
    action: 'innovation',
    target: 'digital-transformation',
  },
  {
    id: 'people',
    title: 'People Focused',
    subtitle: 'Culture, 7S & Open Roles',
    icon: Users,
    action: 'careers',
    target: '/careers',
  },
  {
    id: 'presence',
    title: 'Noida & Global Scale',
    subtitle: '4 Campuses · 4 R&D Centres',
    icon: Globe2,
    action: 'page',
    target: 'about',
  },
  {
    id: 'process',
    title: 'Precision Turnkey EMS',
    subtitle: 'SMT, 3D AOI & Dispatch',
    icon: Layers,
    action: 'page',
    target: 'process',
  },
];

export default function Hero({ onNavigatePage, onNavigateInnovation, onNavigateCareers }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handlePillarClick = (pillar) => {
    if (pillar.action === 'innovation') {
      onNavigateInnovation?.(pillar.target);
    } else if (pillar.action === 'careers') {
      onNavigateCareers?.();
    } else {
      onNavigatePage?.(pillar.target);
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#050507] text-white"
    >
      {/* Ambient Golden Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(245, 196, 81, 0.16), transparent 48%), radial-gradient(circle at 18% 75%, rgba(227, 6, 19, 0.08), transparent 42%)',
        }}
      />

      {/* Interactive Three.js + WebGL 3D Particle Globe & Volumetric Waves */}
      <ParticleGlobeCanvas />

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between px-4 pt-16 pb-10 sm:px-6 lg:min-h-[680px] lg:px-8 lg:pt-20 lg:pb-12">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-3 border-l-2 border-[#F5C451] pl-3.5 text-xs font-medium tracking-wider text-neutral-300 uppercase sm:text-sm">
            <span>Innovating Today. Empowering Tomorrow.</span>
          </div>

          <h1 className="hero-stagger mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
            Shaping a{' '}
            <span className="bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] bg-clip-text text-transparent">
              Smarter Connected
            </span>{' '}
            World<span className="text-[#E30613]">.</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            ISMARTU INDIA Private Limited combines high-speed SMT lines, 4 Noida manufacturing
            campuses, and 4 R&amp;D centres to build next-generation Smartphones, TWS Earbuds,
            Smart Speakers, and Smart TVs.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigatePage?.('about')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] px-6 py-3 text-sm font-bold text-[#050507] shadow-[0_0_28px_rgba(245,196,81,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(245,196,81,0.5)]"
            >
              Discover Our Vision
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateInnovation?.('digital-transformation')}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5C451]/40 bg-black/50 px-6 py-3 text-sm font-semibold text-[#FFE599] backdrop-blur-md transition-colors hover:border-[#F5C451] hover:bg-[#F5C451]/10"
            >
              <Cpu className="h-4 w-4" />
              Innovation Hub
            </button>
          </div>
        </div>

        {/* Bottom 4 Glassmorphic Clickable Pillar Cards */}
        <div className="hero-stagger mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handlePillarClick(pillar)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F5C451]/20 bg-black/55 px-4 py-4 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C451]/60 hover:bg-black/75"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C451]/30 bg-[#F5C451]/10 text-[#F5C451] transition-colors group-hover:bg-[#F5C451] group-hover:text-[#050507]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{pillar.title}</div>
                    <div className="mt-0.5 text-xs text-neutral-400">{pillar.subtitle}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-neutral-500 transition-all group-hover:translate-x-0.5 group-hover:text-[#F5C451]" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
