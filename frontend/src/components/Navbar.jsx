import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, X, ChevronDown } from 'lucide-react';

const MEGA_MENUS = [
  {
    id: 'about',
    label: 'ABOUT US',
    href: '#about',
    items: [
      {
        title: 'OUR STORY',
        action: 'section',
        target: '#about',
        image: '/ismartu-images/image1.png',
      },
      {
        title: 'OUR LEGACY',
        action: 'section',
        target: '#journey',
        image: '/ismartu-images/image4.png',
      },
      {
        title: 'NOIDA CAMPUSES',
        action: 'section',
        target: '#journey',
        image: '/ismartu-images/image14.png',
      },
      {
        title: 'POLICIES & CULTURE',
        action: 'section',
        target: '#policies',
        image: '/ismartu-images/image8.jpeg',
      },
      {
        title: 'CERTIFICATIONS',
        action: 'section',
        target: '#journey',
        image: '/ismartu-images/image25.png',
      },
    ],
  },
  {
    id: 'business',
    label: 'BUSINESS',
    href: '#products',
    items: [
      {
        title: 'SMARTPHONES',
        action: 'section',
        target: '#products',
        image: '/ismartu-images/infinix-note-60-ultra.jpg',
        contain: true,
      },
      {
        title: 'WEARABLES & WATCHES',
        action: 'section',
        target: '#products',
        image: '/ismartu-images/image64.png',
        contain: true,
      },
      {
        title: 'POS & SOUNDBOX',
        action: 'section',
        target: '#products',
        image: '/ismartu-images/image63.png',
        contain: true,
      },
      {
        title: 'SET-TOP BOX & TV',
        action: 'section',
        target: '#products',
        image: '/ismartu-images/image66.png',
        contain: true,
      },
      {
        title: 'SMT & ASSEMBLY',
        action: 'section',
        target: '#process',
        image: '/ismartu-images/image15.jpeg',
      },
    ],
  },
  {
    id: 'innovation',
    label: 'INNOVATION HUB',
    href: '/innovation-hub',
    items: [
      {
        title: 'DIGITAL TRANSFORMATION',
        action: 'innovation',
        target: 'digital-transformation',
        image: '/ismartu-images/image31.png',
      },
      {
        title: 'RESEARCH & DEVELOPMENT',
        action: 'innovation',
        target: 'research-and-development',
        image: '/ismartu-images/image59.png',
        contain: true,
      },
      {
        title: 'DESIGN & PROTOTYPING',
        action: 'innovation',
        target: 'design-and-prototyping',
        image: '/ismartu-images/image65.png',
        contain: true,
      },
      {
        title: 'MANUFACTURING & ASSEMBLY',
        action: 'innovation',
        target: 'manufacturing-and-assembly',
        image: '/ismartu-images/image15.jpeg',
      },
      {
        title: 'QUALITY & PERFORMANCE',
        action: 'innovation',
        target: 'quality-and-performance',
        image: '/ismartu-images/image16.jpeg',
      },
    ],
  },
  {
    id: 'careers',
    label: 'CAREERS',
    href: '/careers',
    items: [
      {
        title: 'LIFE AT ISMARTU',
        action: 'section',
        target: '#policies',
        image: '/ismartu-images/image8.jpeg',
      },
      {
        title: 'JOB OPENINGS',
        action: 'careers',
        target: '/careers',
        image: '/ismartu-images/image9.jpeg',
      },
    ],
  },
  {
    id: 'contact',
    label: 'CONTACT US',
    href: '#contact',
    items: [],
  },
];

export default function Navbar({
  isCareers,
  isHrPortal,
  isPrivacyPolicy,
  isInnovation,
  activePage,
  onNavigateCareers,
  onNavigateHrPortal,
  onNavigateInnovation,
  onNavigateHome,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const progressBarRef = useRef(null);

  const isSubPage = Boolean(isCareers || isHrPortal || isPrivacyPolicy || isInnovation);
  const isHomeOverlay = activePage === 'home' && !isSubPage;
  const useLightText =
    isHomeOverlay && !isScrolled && !activeMenuId && !searchOpen && !mobileOpen;

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrolled = window.scrollY > 36;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      if (!progressBarRef.current) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      progressBarRef.current.style.width = `${pct}%`;
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isSubPage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenuId(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const executeItemAction = (item) => {
    setActiveMenuId(null);
    setMobileOpen(false);
    setSearchOpen(false);

    if (item.action === 'careers') {
      onNavigateCareers?.();
    } else if (item.action === 'hr-portal') {
      onNavigateHrPortal?.();
    } else if (item.action === 'innovation') {
      onNavigateInnovation?.(item.target);
    } else {
      onNavigateHome?.(item.target);
    }
  };

  const handleTopClick = (e, menu) => {
    if (menu.id === 'contact') {
      e.preventDefault();
      onNavigateHome?.('#contact');
      setActiveMenuId(null);
      return;
    }
    if (menu.id === 'careers') {
      e.preventDefault();
      onNavigateCareers?.();
      setActiveMenuId(null);
      return;
    }
    if (menu.id === 'innovation') {
      e.preventDefault();
      onNavigateInnovation?.('');
      setActiveMenuId(null);
      return;
    }
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(menu.href);
      setActiveMenuId(null);
    }
  };

  const activeMegaMenu = useMemo(
    () => MEGA_MENUS.find((m) => m.id === activeMenuId && m.items.length > 0) || null,
    [activeMenuId],
  );

  const searchableItems = useMemo(
    () =>
      MEGA_MENUS.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          category: group.label,
        })),
      ),
    [],
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return searchableItems.slice(0, 6);
    return searchableItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q),
    );
  }, [searchQuery, searchableItems]);

  const isTopItemActive = (id) => {
    if (activeMenuId === id) return true;
    if (id === 'about' && (activePage === 'about' || activePage === 'policies')) return true;
    if (id === 'business' && (activePage === 'products' || activePage === 'process')) return true;
    if (id === 'contact' && activePage === 'contact') return true;
    if (id === 'innovation' && isInnovation) return true;
    if (id === 'careers' && (isCareers || isHrPortal)) return true;
    return false;
  };

  return (
    <header
      className={`${
        isHomeOverlay ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-50 transition-colors duration-300 ${
        useLightText
          ? 'border-b border-transparent bg-gradient-to-b from-black/65 via-black/30 to-transparent'
          : 'border-b border-neutral-200 bg-white/95 backdrop-blur-md'
      }`}
      onMouseLeave={() => setActiveMenuId(null)}
    >
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-0.5 bg-[#E30613]"
        style={{ width: '0%' }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome('');
            }
            setActiveMenuId(null);
          }}
          className="flex items-center py-3 focus:outline-none"
        >
          <img
            src="/ismartu-logo.png"
            alt="ISMARTU"
            className={`h-7 w-auto object-contain transition-all sm:h-8 ${
              useLightText ? 'brightness-0 invert' : ''
            }`}
          />
        </a>

        {/* Desktop Dixon-style uppercase navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {MEGA_MENUS.map((menu) => {
            const active = isTopItemActive(menu.id);
            return (
              <a
                key={menu.id}
                href={menu.href}
                onMouseEnter={() => {
                  setActiveMenuId(menu.items.length > 0 ? menu.id : null);
                  setSearchOpen(false);
                }}
                onFocus={() => setActiveMenuId(menu.items.length > 0 ? menu.id : null)}
                onClick={(e) => handleTopClick(e, menu)}
                aria-expanded={menu.items.length > 0 ? activeMenuId === menu.id : undefined}
                className={`relative py-4 text-[13px] font-medium tracking-wider uppercase transition-colors ${
                  useLightText
                    ? 'text-white/90 hover:text-white'
                    : active
                      ? 'text-[#0A0A0B]'
                      : 'text-neutral-700 hover:text-[#0A0A0B]'
                }`}
              >
                {menu.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#E30613] transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setActiveMenuId(null);
            }}
            aria-label="Search site"
            className={`inline-flex items-center justify-center rounded-lg p-2 transition-colors ${
              useLightText
                ? 'text-white/90 hover:bg-white/15 hover:text-white'
                : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0A0A0B]'
            }`}
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className={`inline-flex items-center justify-center rounded-lg p-2 lg:hidden ${
              useLightText
                ? 'text-white hover:bg-white/15'
                : 'text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Image Mega-Menu (Desktop) */}
      {activeMegaMenu && (
        <div className="hidden border-t border-neutral-200 bg-[#F3F4F6] shadow-xl lg:block">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-5 gap-6">
              {activeMegaMenu.items.map((item) => (
                <button
                  key={`${activeMegaMenu.id}-${item.title}`}
                  type="button"
                  onClick={() => executeItemAction(item)}
                  className="group flex flex-col text-left focus:outline-none"
                >
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-200/80 shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#E30613]/50 group-hover:shadow-md ${
                      item.contain ? 'bg-white p-3' : 'bg-neutral-200'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        item.contain ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="mt-3 text-[11px] font-semibold tracking-wider text-neutral-700 uppercase transition-colors group-hover:text-[#E30613]">
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Bar */}
      {searchOpen && (
        <div className="border-t border-neutral-200 bg-[#F3F4F6] shadow-lg">
          <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Innovation Hub, Digital Transformation, Products, Careers, HR Portal..."
                className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pr-4 pl-10 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
              />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {searchResults.map((item) => (
                <button
                  key={`${item.category}-${item.title}`}
                  type="button"
                  onClick={() => executeItemAction(item)}
                  className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-2 text-left transition-colors hover:border-[#E30613]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-10 w-14 shrink-0 rounded object-cover"
                  />
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#E30613] uppercase">
                      {item.category}
                    </div>
                    <div className="text-xs font-semibold text-[#0A0A0B]">{item.title}</div>
                  </div>
                </button>
              ))}
              {searchResults.length === 0 && (
                <p className="col-span-3 text-xs text-neutral-500">No matching pages found.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {MEGA_MENUS.map((menu) => {
              const hasItems = menu.items.length > 0;
              const expanded = mobileExpanded === menu.id;
              return (
                <div key={menu.id} className="border-b border-neutral-100 py-1.5">
                  <div className="flex items-center justify-between">
                    <a
                      href={menu.href}
                      onClick={(e) => {
                        handleTopClick(e, menu);
                        setMobileOpen(false);
                      }}
                      className="py-1.5 text-xs font-semibold tracking-wider text-[#0A0A0B] uppercase"
                    >
                      {menu.label}
                    </a>
                    {hasItems && (
                      <button
                        type="button"
                        aria-label={`Expand ${menu.label}`}
                        onClick={() => setMobileExpanded(expanded ? null : menu.id)}
                        className="rounded p-1 text-neutral-500 hover:bg-neutral-100"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {hasItems && expanded && (
                    <div className="mt-2 grid grid-cols-2 gap-3 pb-2">
                      {menu.items.map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => executeItemAction(item)}
                          className="text-left"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="aspect-[16/9] w-full rounded object-cover"
                          />
                          <div className="mt-1 text-[11px] font-medium text-neutral-700 uppercase">
                            {item.title}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
