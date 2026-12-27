import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Factory,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { CUSTOMERS_DATA, CUSTOMER_SECTORS } from '../data/customersData';

export default function CustomerPage({
  slug = '',
  onBackHome,
  onNavigateCustomer,
  onNavigateContact,
}) {
  const normalizedSlug = (slug || '').trim().toLowerCase();
  const activeCustomer = normalizedSlug
    ? CUSTOMERS_DATA.find((c) => c.slug === normalizedSlug)
    : null;

  if (!activeCustomer) {
    return (
      <CustomersOverview
        onBackHome={onBackHome}
        onNavigateCustomer={onNavigateCustomer}
        onNavigateContact={onNavigateContact}
      />
    );
  }

  const activeIndex = CUSTOMERS_DATA.findIndex((c) => c.slug === activeCustomer.slug);
  const prevCustomer =
    CUSTOMERS_DATA[(activeIndex - 1 + CUSTOMERS_DATA.length) % CUSTOMERS_DATA.length];
  const nextCustomer = CUSTOMERS_DATA[(activeIndex + 1) % CUSTOMERS_DATA.length];
  const relatedCustomers = CUSTOMERS_DATA.filter(
    (c) => c.slug !== activeCustomer.slug && c.sector === activeCustomer.sector,
  ).slice(0, 4);

  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      {/* Hero & Breadcrumb */}
      <section className="relative overflow-hidden bg-[#0A0A0B] py-14 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: `radial-gradient(circle at 82% 20%, ${activeCustomer.accent}55, transparent 48%)`,
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-400"
          >
            <button
              type="button"
              onClick={() => onBackHome?.()}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateCustomer?.('')}
              className="transition-colors hover:text-white"
            >
              Customers
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <span className="text-white">{activeCustomer.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase"
                  style={{
                    backgroundColor: `${activeCustomer.accent}22`,
                    color: activeCustomer.accent,
                    border: `1px solid ${activeCustomer.accent}55`,
                  }}
                >
                  {activeCustomer.badge}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {activeCustomer.sector}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {activeCustomer.name}
                <span className="text-[#E30613]">.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                {activeCustomer.headline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateContact?.()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c20510]"
                >
                  Partner With ISMARTU
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateCustomer?.('')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All Customers
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <div className="flex h-36 items-center justify-center rounded-xl bg-white p-6 shadow-lg">
                  <img
                    src={activeCustomer.logo}
                    alt={activeCustomer.name}
                    className="max-h-24 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg border border-white/10 bg-black/30 px-2 py-2.5">
                    <div className="font-mono text-xs font-bold text-white">4 Campuses</div>
                    <div className="mt-0.5 text-[10px] text-neutral-400">Noida EMS</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-black/30 px-2 py-2.5">
                    <div className="font-mono text-xs font-bold text-white">ISO 9001</div>
                    <div className="mt-0.5 text-[10px] text-neutral-400">Quality</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-black/30 px-2 py-2.5">
                    <div className="font-mono text-xs font-bold text-white">SAP + MOM</div>
                    <div className="mt-0.5 text-[10px] text-neutral-400">Traceable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                <Factory className="h-4 w-4" />
                Manufacturing Partnership
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0B]">
                End-to-End EMS Execution for {activeCustomer.name}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {activeCustomer.overview}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#0A0A0B]">
                Key Capabilities Delivered
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {activeCustomer.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#E30613]/40"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0B]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E30613]" />
                      {cap.title}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">{cap.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {activeCustomer.featuredImage && (
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
                <div className="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                  Category Hardware Showcase
                </div>
                <div className="mt-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-neutral-50 p-4">
                  <img
                    src={activeCustomer.featuredImage}
                    alt={`${activeCustomer.name} hardware`}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h3 className="font-display text-base font-bold text-[#0A0A0B]">
                ISMARTU Production Standards
              </h3>
              <ul className="mt-4 space-y-3 text-xs text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>
                    <strong>14 High-Speed SMT Lines</strong> (FUJI NXT III/II &amp; ASM) + 35
                    assembly lines
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>
                    <strong>300 m²+ Reliability Lab</strong> executing 100+ environmental, drop, and
                    RF tests
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>
                    <strong>ISO 9001, ISO 14001 &amp; ANSI/ESD S20.20</strong> certified campuses
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>
                    <strong>Noida Footprint</strong>: Sector 63 (D-197, D-198, D-199) &amp; Phase II
                    (C-39)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Customers in Same Sector */}
        {relatedCustomers.length > 0 && (
          <div className="mt-14">
            <h3 className="font-display text-lg font-bold text-[#0A0A0B]">
              More in {activeCustomer.sector}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {relatedCustomers.map((customer) => (
                <button
                  key={customer.slug}
                  type="button"
                  onClick={() => onNavigateCustomer?.(customer.slug)}
                  className="group flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-4 text-center shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#E30613]"
                >
                  <div className="flex h-12 w-full items-center justify-center">
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-3 text-xs font-bold text-[#0A0A0B] group-hover:text-[#E30613]">
                    {customer.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-neutral-500">
                    {customer.badge}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next Customer Footer Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8">
          <button
            type="button"
            onClick={() => onNavigateCustomer?.(prevCustomer.slug)}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#E30613] hover:text-[#E30613]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevCustomer.name}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCustomer?.('')}
            className="text-xs font-semibold text-neutral-600 underline-offset-4 hover:text-[#E30613] hover:underline"
          >
            View All 18 Customers
          </button>

          <button
            type="button"
            onClick={() => onNavigateCustomer?.(nextCustomer.slug)}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#E30613] hover:text-[#E30613]"
          >
            <span>{nextCustomer.name}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

function CustomersOverview({ onBackHome, onNavigateCustomer, onNavigateContact }) {
  const [selectedSector, setSelectedSector] = useState('All');
  const [query, setQuery] = useState('');

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CUSTOMERS_DATA.filter((c) => {
      const matchesSector = selectedSector === 'All' || c.sector === selectedSector;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.badge.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [selectedSector, query]);

  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      <section className="relative overflow-hidden bg-[#0A0A0B] py-14 text-white sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(227, 6, 19, 0.35), transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-400"
          >
            <button
              type="button"
              onClick={() => onBackHome?.()}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-neutral-600" aria-hidden="true" />
            <span className="text-white">Customers</span>
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
                18+ Global &amp; Domestic Brands
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Our Customers<span className="text-[#E30613]">.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                Trusted by leading smartphone, telecom, fintech POS, display, and consumer
                electronics brands. Select any customer below to view their dedicated EMS profile.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateContact?.()}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c20510]"
            >
              Become a Partner
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {CUSTOMER_SECTORS.map((sector) => (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedSector === sector
                    ? 'bg-[#0A0A0B] text-white'
                    : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:text-[#E30613]'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter customers..."
              className="w-full rounded-lg border border-neutral-300 bg-white py-2 pr-3 pl-9 text-xs text-neutral-900 focus:border-[#E30613] focus:outline-none"
            />
          </div>
        </div>

        {/* Customers Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCustomers.map((customer) => (
            <button
              key={customer.slug}
              type="button"
              onClick={() => onNavigateCustomer?.(customer.slug)}
              className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#E30613] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-14 w-36 items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 px-3 py-2">
                    <img
                      src={customer.logo}
                      alt={customer.name}
                      className="max-h-10 w-auto max-w-full object-contain"
                    />
                  </div>
                  <span
                    className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      backgroundColor: `${customer.accent}15`,
                      color: customer.accent,
                    }}
                  >
                    {customer.badge}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-lg font-bold text-[#0A0A0B] group-hover:text-[#E30613]">
                  {customer.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                  {customer.headline}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs font-semibold text-neutral-700 group-hover:text-[#E30613]">
                <span>{customer.sector}</span>
                <span className="inline-flex items-center gap-1">
                  View Profile
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredCustomers.length === 0 && (
          <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
            No customers match your filter.
          </div>
        )}
      </section>
    </div>
  );
}
