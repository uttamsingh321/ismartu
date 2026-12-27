import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { CUSTOMERS_DATA } from '../data/customersData';

const MEGA_MENUS = [
  {
    id: 'about',
    label: 'ABOUT US',
    href: '#about',
    description:
      'Discover our Noida campuses, leadership legacy, global certifications, and 7S workplace culture.',
    ctaLabel: 'Explore About Us',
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
    description:
      'End-to-end electronics manufacturing across smartphones, wearables, fintech POS, smart TVs, and SMT lines.',
    ctaLabel: 'View All Products',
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
    id: 'customers',
    label: 'CUSTOMERS',
    href: '/customers',
    description:
      'Trusted by 18+ global and domestic brands across smartphones, fintech POS, telecom, displays, and audio.',
    ctaLabel: 'View All 18 Customers',
    items: CUSTOMERS_DATA.map((c) => ({
      title: c.name,
      action: 'customer',
      target: c.slug,
      image: c.logo,
      badge: c.badge,
      contain: true,
    })),
  },
  {
    id: 'innovation',
    label: 'INNOVATION HUB',
    href: '/innovation-hub',
    description:
      'Industry 4.0 automation, R&D engineering, rapid prototyping, and zero-defect quality systems.',
    ctaLabel: 'Open Innovation Hub',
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
    description:
      'Build the future of electronics manufacturing in India with our engineering and operations teams.',
    ctaLabel: 'View Open Roles',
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

const EXTRA_SEARCH_ITEMS = [
  {
    title: 'CONTACT US & CAMPUSES',
    category: 'CONTACT',
    action: 'section',
    target: '#contact',
    image: '/ismartu-images/image14.png',
  },
  {
    title: 'HR PORTAL',
    category: 'CAREERS',
    action: 'hr-portal',
    target: '/hr-portal',
    image: '/ismartu-images/image9.jpeg',
  },
  {
    title: 'INNOVATION HUB OVERVIEW',
    category: 'INNOVATION HUB',
    action: 'innovation',
    target: '',
    image: '/ismartu-images/image31.png',
  },
];

export default function Navbar({
  isCareers,
  isHrPortal,
  isPrivacyPolicy,
  isInnovation,
  innovationSlug,
  isCustomers,
  customerSlug,
  activePage,
  onNavigateCareers,
  onNavigateHrPortal,
  onNavigateInnovation,
  onNavigateCustomer,
  onNavigateHome,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const progressBarRef = useRef(null);
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);

  const isSubPage = Boolean(
    isCareers || isHrPortal || isPrivacyPolicy || isInnovation || isCustomers,
  );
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
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveMenuId(null);
        setMobileOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenuId(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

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
    } else if (item.action === 'customer') {
      onNavigateCustomer?.(item.target);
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
    if (menu.id === 'customers') {
      e.preventDefault();
      onNavigateCustomer?.('');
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
    () => [
      ...MEGA_MENUS.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          category: group.label,
        })),
      ),
      ...EXTRA_SEARCH_ITEMS,
    ],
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
    if (id === 'customers' && isCustomers) return true;
    if (id === 'careers' && (isCareers || isHrPortal)) return true;
    return false;
  };

  return (
    <header
      ref={headerRef}
      className={`${
        isHomeOverlay ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-50 transition-all duration-300 ${
        useLightText
          ? 'border-b border-transparent bg-gradient-to-b from-black/70 via-black/35 to-transparent'
          : 'border-b border-neutral-200 bg-white/95 shadow-xs backdrop-blur-md'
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
          aria-label="ISMARTU Home"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome('');
            }
            setActiveMenuId(null);
            setSearchOpen(false);
            setMobileOpen(false);
          }}
          className="flex items-center py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E30613] rounded"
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
            const hasItems = menu.items.length > 0;
            const isMenuOpen = activeMenuId === menu.id;
            return (
              <a
                key={menu.id}
                href={menu.href}
                onMouseEnter={() => {
                  setActiveMenuId(hasItems ? menu.id : null);
                  setSearchOpen(false);
                }}
                onFocus={() => setActiveMenuId(hasItems ? menu.id : null)}
                onClick={(e) => handleTopClick(e, menu)}
                aria-expanded={hasItems ? isMenuOpen : undefined}
                aria-controls={hasItems ? `mega-menu-${menu.id}` : undefined}
                className={`group relative inline-flex items-center gap-1 py-4 text-[13px] font-medium tracking-wider uppercase transition-colors focus:outline-none focus-visible:text-[#E30613] ${
                  useLightText
                    ? 'text-white/90 hover:text-white'
                    : active
                      ? 'text-[#0A0A0B]'
                      : 'text-neutral-700 hover:text-[#0A0A0B]'
                }`}
              >
                <span>{menu.label}</span>
                {hasItems && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                      isMenuOpen ? 'rotate-180 opacity-100 text-[#E30613]' : ''
                    }`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-center bg-[#E30613] transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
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
              setMobileOpen(false);
            }}
            aria-label="Search site"
            aria-expanded={searchOpen}
            title="Search (Ctrl+K)"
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
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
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
        <div
          id={`mega-menu-${activeMegaMenu.id}`}
          className="animate-modal-in hidden border-t border-neutral-200 bg-[#F3F4F6] shadow-xl lg:block"
        >
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-12 items-start gap-8">
              <div className="col-span-3 flex flex-col justify-between border-r border-neutral-200/80 pr-6">
                <div>
                  <div className="text-[11px] font-bold tracking-[0.14em] text-[#E30613] uppercase">
                    {activeMegaMenu.label}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    {activeMegaMenu.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleTopClick(e, activeMegaMenu)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0B] transition-colors hover:text-[#E30613]"
                >
                  <span>{activeMegaMenu.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {activeMegaMenu.id === 'customers' ? (
                <div className="col-span-9 grid grid-cols-6 gap-3">
                  {activeMegaMenu.items.map((item) => {
                    const isItemActive = isCustomers && customerSlug === item.target;
                    return (
                      <button
                        key={`${activeMegaMenu.id}-${item.target}`}
                        type="button"
                        onClick={() => executeItemAction(item)}
                        className={`group flex flex-col items-center rounded-xl border bg-white p-2.5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30613] hover:shadow-md focus:outline-none ${
                          isItemActive
                            ? 'border-[#E30613] ring-1 ring-[#E30613]/30'
                            : 'border-neutral-200/80'
                        }`}
                      >
                        <div className="flex h-10 w-full items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="max-h-8 w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>
                        <div
                          className={`mt-1.5 w-full truncate text-[10px] font-semibold tracking-wider uppercase transition-colors group-hover:text-[#E30613] ${
                            isItemActive ? 'text-[#E30613]' : 'text-neutral-700'
                          }`}
                        >
                          {item.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={`col-span-9 grid gap-5 ${
                    activeMegaMenu.items.length <= 2
                      ? 'max-w-lg grid-cols-2'
                      : activeMegaMenu.items.length === 3
                        ? 'grid-cols-3'
                        : 'grid-cols-5'
                  }`}
                >
                  {activeMegaMenu.items.map((item) => {
                    const isItemActive =
                      isInnovation &&
                      item.action === 'innovation' &&
                      innovationSlug === item.target;
                    return (
                      <button
                        key={`${activeMegaMenu.id}-${item.title}`}
                        type="button"
                        onClick={() => executeItemAction(item)}
                        className="group flex flex-col text-left focus:outline-none"
                      >
                        <div
                          className={`aspect-[16/10] w-full overflow-hidden rounded-xl border shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#E30613]/50 group-hover:shadow-md ${
                            isItemActive
                              ? 'border-[#E30613] ring-1 ring-[#E30613]/30'
                              : 'border-neutral-200/80'
                          } ${item.contain ? 'bg-white p-3' : 'bg-neutral-200'}`}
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
                        <div
                          className={`mt-3 text-[11px] font-semibold tracking-wider uppercase transition-colors group-hover:text-[#E30613] ${
                            isItemActive ? 'text-[#E30613]' : 'text-neutral-700'
                          }`}
                        >
                          {item.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Bar */}
      {searchOpen && (
        <div className="animate-modal-in border-t border-neutral-200 bg-[#F3F4F6] shadow-lg">
          <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchResults.length > 0) {
                    e.preventDefault();
                    executeItemAction(searchResults[0]);
                  }
                }}
                placeholder="Search Innovation Hub, Digital Transformation, Products, Careers, HR Portal..."
                className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pr-9 pl-10 text-sm text-neutral-900 focus:border-[#E30613] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-neutral-500">
              <span>
                {searchQuery.trim()
                  ? `${searchResults.length} result${searchResults.length === 1 ? '' : 's'}`
                  : 'Popular destinations'}
              </span>
              <span className="hidden sm:inline">Press Enter to open top result · Esc to close</span>
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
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
                    className={`h-10 w-14 shrink-0 rounded ${
                      item.contain ? 'bg-white object-contain p-0.5' : 'object-cover'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[10px] font-semibold tracking-wider text-[#E30613] uppercase">
                      {item.category}
                    </div>
                    <div className="truncate text-xs font-semibold text-[#0A0A0B]">
                      {item.title}
                    </div>
                  </div>
                </button>
              ))}
              {searchResults.length === 0 && (
                <p className="col-span-3 py-2 text-xs text-neutral-500">
                  No matching pages found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-neutral-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {MEGA_MENUS.map((menu) => {
              const hasItems = menu.items.length > 0;
              const expanded = mobileExpanded === menu.id;
              const active = isTopItemActive(menu.id);
              return (
                <div key={menu.id} className="border-b border-neutral-100 py-1.5 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <a
                      href={menu.href}
                      onClick={(e) => {
                        handleTopClick(e, menu);
                        setMobileOpen(false);
                      }}
                      className={`py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                        active ? 'text-[#E30613]' : 'text-[#0A0A0B]'
                      }`}
                    >
                      {menu.label}
                    </a>
                    {hasItems && (
                      <button
                        type="button"
                        aria-label={`Expand ${menu.label}`}
                        aria-expanded={expanded}
                        onClick={() => setMobileExpanded(expanded ? null : menu.id)}
                        className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180 text-[#E30613]' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {hasItems && expanded && (
                    <div className="mt-2 grid grid-cols-2 gap-3 pb-3">
                      {menu.items.map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => executeItemAction(item)}
                          className="group text-left"
                        >
                          <div
                            className={`aspect-[16/9] w-full overflow-hidden rounded-lg border border-neutral-200/80 ${
                              item.contain ? 'bg-white p-1.5' : 'bg-neutral-100'
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className={`h-full w-full ${
                                item.contain ? 'object-contain' : 'object-cover'
                              }`}
                            />
                          </div>
                          <div className="mt-1.5 text-[11px] font-medium text-neutral-700 uppercase group-hover:text-[#E30613]">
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
