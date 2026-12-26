import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Cpu,
  Globe2,
  Layers,
  Lightbulb,
  Pause,
  Play,
  Users,
} from 'lucide-react';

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
  const bgVideoRef = useRef(null);
  const [bgPlaying, setBgPlaying] = useState(true);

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

  const toggleBgVideo = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setBgPlaying(true);
    } else {
      v.pause();
      setBgPlaying(false);
    }
  };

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
      {/* Full-Bleed 15-Second Company Opening Video */}
      <video
        ref={bgVideoRef}
        src="/videos/ismartu-intro-15s.mp4?v=4"
        poster="/ismartu-images/image1.png"
        autoPlay
        muted
        loop
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-105"
      />

      {/* Subtle Left Readability Scrim — Keeps Video Bright & Clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/65 via-[#050507]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/45 via-transparent to-transparent"
      />

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto flex min-h-[min(94dvh,780px)] max-w-7xl flex-col justify-between px-4 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-10 lg:px-8 lg:pt-32 lg:pb-12">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-3 border-l-2 border-[#F5C451] pl-3.5 text-[11px] font-medium tracking-wider text-neutral-200 uppercase sm:text-sm">
            <span>Innovating Today. Empowering Tomorrow.</span>
          </div>

          <h1 className="hero-stagger mt-5 font-display text-[clamp(2rem,5.2vw,3.75rem)] leading-[1.08] font-extrabold tracking-tight text-white">
            Precision Scale for a{' '}
            <span className="bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] bg-clip-text text-transparent">
              Smarter Connected
            </span>{' '}
            World<span className="text-[#E30613]">.</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
            ISMARTU INDIA Private Limited combines 14 high-speed SMT lines, 4 Noida manufacturing
            campuses, and 6,000+ specialists to deliver 4M+ smart devices every month.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage?.('about')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] px-6 py-3 text-sm font-bold text-[#050507] shadow-[0_0_28px_rgba(245,196,81,0.3)] transition-all hover:scale-[1.02]"
            >
              Discover Our Vision
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateInnovation?.('digital-transformation')}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5C451]/45 bg-black/55 px-6 py-3 text-sm font-semibold text-[#FFE599] backdrop-blur-md transition-colors hover:border-[#F5C451] hover:bg-[#F5C451]/15"
            >
              <Cpu className="h-4 w-4" />
              Innovation Hub
            </button>

            <button
              type="button"
              onClick={toggleBgVideo}
              aria-label={bgPlaying ? 'Pause background video' : 'Play background video'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-white/15"
            >
              {bgPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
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
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F5C451]/25 bg-black/60 px-4 py-4 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5C451]/70 hover:bg-black/80"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5C451]/30 bg-[#F5C451]/15 text-[#F5C451] transition-colors group-hover:bg-[#F5C451] group-hover:text-[#050507]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{pillar.title}</div>
                    <div className="mt-0.5 text-xs text-neutral-300">{pillar.subtitle}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 transition-all group-hover:translate-x-0.5 group-hover:text-[#F5C451]" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
