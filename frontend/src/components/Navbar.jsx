import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Briefcase,
  Info,
  History,
  Package,
  Workflow,
  ShieldCheck,
  Mail,
} from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about', icon: Info },
  { label: 'Journey', href: '#journey', icon: History },
  { label: 'Products', href: '#products', icon: Package },
  { label: 'Process', href: '#process', icon: Workflow },
  { label: 'Policies', href: '#policies', icon: ShieldCheck },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar({ isCareers, onNavigateCareers, onNavigateHome }) {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isCareers]);

  const handleSectionClick = (e, href) => {
    if (isCareers && onNavigateHome) {
      e.preventDefault();
            onNavigateHome(href);
    }
    setOpen(false);
  };

  const handleCareersClick = (e) => {
    e.preventDefault();
    onNavigateCareers?.();
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-0.5 bg-[#E30613] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            if (isCareers && onNavigateHome) {
              e.preventDefault();
              onNavigateHome('');
            }
          }}
          className="flex items-center gap-3 focus:outline-none"
        >
          <img
            src="/ismartu-logo.png"
            alt="ISMARTU"
            className="h-7 w-auto object-contain sm:h-8"
          />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleSectionClick(e, href)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-[#0A0A0B]"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </a>
          ))}
          <a
            href="/careers"
            onClick={handleCareersClick}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
              isCareers ? 'text-[#E30613]' : 'text-[#0A0A0B] hover:text-[#E30613]'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Careers
          </a>
        </nav>

        <div className="hidden md:flex">
          <a
            href="#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#0A0A0B] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#E30613]"
          >
            Partner With Us
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleSectionClick(e, href)}
                className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
            <a
              href="/careers"
              onClick={handleCareersClick}
              className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-[#E30613] hover:bg-neutral-100"
            >
              <Briefcase className="h-4 w-4" />
              Careers
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, '#contact')}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E30613]"
            >
              Partner With Us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
