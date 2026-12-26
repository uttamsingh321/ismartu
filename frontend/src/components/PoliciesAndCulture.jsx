import { useState } from 'react';
import {
  Clock,
  CalendarDays,
  TrendingUp,
  Award,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

const tabs = [
  { id: 'time', index: '01', label: 'Time Office & Leave', icon: Clock },
  { id: 'performance', index: '02', label: 'Performance, Pay & Promotion', icon: TrendingUp },
  { id: 'benefits', index: '03', label: 'Rewards, Insurance & Benefits', icon: Award },
  { id: 'conduct', index: '04', label: '7S, Dress & Conduct', icon: ShieldCheck },
];

const cultureHighlights = [
  {
    code: 'C1',
    title: 'Merit-First Growth',
    detail: 'Bi-annual bell-curve reviews and clear 18–24 month promotion velocity.',
  },
  {
    code: 'C2',
    title: '7S Shop-Floor Discipline',
    detail: 'Daily Sort, Straighten, Shine, Standardize, Sustain, Safety, and Save.',
  },
  {
    code: 'C3',
    title: 'Welfare & Recognition',
    detail: 'Group mediclaim, term life cover, team budgets, and tiered R&R awards.',
  },
  {
    code: 'C4',
    title: 'ESD & Campus Safety',
    detail: 'Strict anti-static compliance, PPE norms, and zero-tolerance conduct.',
  },
];

export default function PoliciesAndCulture({ policies }) {
  const [activeTab, setActiveTab] = useState('time');

  return (
    <section
      id="policies"
      className="border-t border-neutral-200 bg-[#F7F8FA] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Swiss Header */}
        <div className="grid gap-8 border-b border-neutral-200 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-widest text-[#E30613] uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-[#E30613]" />
              On-Roll Policies, Benefits &amp; Workplace Standards
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-5xl sm:leading-[1.08]">
              People, Policies &amp; Operational Discipline.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-600">
              Transparent working norms, merit-driven performance reviews,
              employee welfare benefits, and 7S shop-floor standards across
              ISMARTU India.
            </p>
          </div>
        </div>

        {/* Culture Highlights Bento Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cultureHighlights.map((item) => (
            <div
              key={item.code}
              className="group rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#E30613] uppercase">
                  {item.code}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-200 transition-colors group-hover:bg-[#E30613]" />
              </div>
              <h3 className="mt-3 text-sm font-bold tracking-tight text-[#0A0A0B]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Swiss Underline Tab Bar */}
        <div
          role="tablist"
          aria-label="Policy categories"
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-b border-neutral-200"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2.5 pb-4 text-sm font-semibold transition-colors focus:outline-none ${
                  active
                    ? 'text-[#0A0A0B]'
                    : 'text-neutral-500 hover:text-[#0A0A0B]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold ${
                    active ? 'text-[#E30613]' : 'text-neutral-400'
                  }`}
                >
                  {tab.index}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    active ? 'text-[#E30613]' : 'text-neutral-400'
                  }`}
                />
                <span>{tab.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-[#E30613]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Time Office & Leave */}
        {activeTab === 'time' && (
          <div
            role="tabpanel"
            className="animate-tab-panel mt-10 grid gap-6 lg:grid-cols-12"
          >
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0A0A0B]">
                  <Clock className="h-4 w-4 text-[#E30613]" />
                  Time Office Policy
                </div>
                <span className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                  Shifts &amp; Norms
                </span>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-neutral-200 bg-[#F7F8FA] text-[#0A0A0B]">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Dept
                      </th>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Day
                      </th>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Night
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white">
                    {policies.timeOffice.shifts.map((shift) => (
                      <tr key={shift.department}>
                        <td className="px-4 py-3 font-semibold text-[#0A0A0B]">
                          {shift.department}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-neutral-600">
                          {shift.day}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-neutral-600">
                          {shift.night}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 divide-y divide-neutral-100 rounded-xl border border-neutral-200 bg-[#F7F8FA]/60">
                {policies.timeOffice.norms.map((norm) => (
                  <div
                    key={norm.label}
                    className="flex items-start justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <span className="font-semibold text-[#0A0A0B]">{norm.label}</span>
                    <span className="text-right text-neutral-600">{norm.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0A0A0B]">
                  <CalendarDays className="h-4 w-4 text-[#E30613]" />
                  Working Days &amp; Leave Policy
                </div>
                <span className="rounded-md border border-neutral-200 bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-neutral-700">
                  {policies.workingDaysAndLeave.workingDays}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {policies.workingDaysAndLeave.leaves.map((leave, idx) => (
                  <div
                    key={leave.title}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4 transition-colors hover:border-neutral-300 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#0A0A0B]">
                        {leave.title}
                      </h4>
                      <span className="font-mono text-[11px] font-semibold text-neutral-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {leave.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Performance, Pay & Promotion */}
        {activeTab === 'performance' && (
          <div
            role="tabpanel"
            className="animate-tab-panel mt-10 grid gap-6 lg:grid-cols-12"
          >
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Performance Review &amp; Bell Curve Distribution
                </h3>
                <span className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                  Bi-Annual &amp; Monthly
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-xs text-neutral-600">
                {policies.performanceReview.cycles.map((cycle) => (
                  <li key={cycle} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                    <span>{cycle}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 overflow-x-auto rounded-xl border border-neutral-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-neutral-200 bg-[#F7F8FA] text-[#0A0A0B]">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Rating
                      </th>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Definition
                      </th>
                      <th className="px-4 py-3 font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Score
                      </th>
                      <th className="px-4 py-3 text-right font-mono text-[11px] font-semibold tracking-wider uppercase">
                        Share
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white">
                    {policies.performanceReview.bellCurve.map((row) => (
                      <tr key={row.rating}>
                        <td className="px-4 py-3">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#E30613]/25 bg-[#E30613]/5 font-mono text-xs font-bold text-[#E30613]">
                            {row.rating}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-neutral-700">
                          {row.definition}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] font-medium text-[#0A0A0B]">
                          {row.score}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs font-bold text-[#0A0A0B]">
                          {row.population}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
                <h3 className="border-b border-neutral-100 pb-4 text-sm font-bold text-[#0A0A0B]">
                  Compensation Structure Highlights
                </h3>
                <div className="mt-5 space-y-4">
                  {policies.compensation.map((block) => (
                    <div
                      key={block.title}
                      className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4"
                    >
                      <h4 className="font-mono text-[11px] font-bold tracking-wider text-[#0A0A0B] uppercase">
                        {block.title}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-neutral-600">
                        {block.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E30613]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
                <h3 className="border-b border-neutral-100 pb-4 text-sm font-bold text-[#0A0A0B]">
                  Promotion Policy Highlights
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
                    <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                      Minimum Tenure
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#0A0A0B]">
                      {policies.promotion.minTenure}
                    </p>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
                    <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                      Eligibility
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#0A0A0B]">
                      {policies.promotion.minRating}
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-1.5 text-xs text-neutral-600">
                  <p className="font-semibold text-[#0A0A0B]">Promotion Velocity</p>
                  {policies.promotion.velocity.map((v) => (
                    <p key={v} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#E30613]" />
                      <span>{v}</span>
                    </p>
                  ))}
                  <p className="pt-2 text-neutral-500">
                    {policies.promotion.conductRule}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Rewards, Insurance & Benefits */}
        {activeTab === 'benefits' && (
          <div
            role="tabpanel"
            className="animate-tab-panel mt-10 grid gap-6 lg:grid-cols-12"
          >
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Reward &amp; Recognition (R&amp;R) Policy
                </h3>
                <span className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                  4 Tiers
                </span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {policies.rewards.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4"
                  >
                    <h4 className="font-mono text-[11px] font-bold tracking-wider text-[#E30613] uppercase">
                      {group.category}
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-neutral-700">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
                  <h3 className="text-sm font-bold text-[#0A0A0B]">
                    Mediclaim &amp; Insurance Coverage
                  </h3>
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    {policies.insurance.eligibility}
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {policies.insurance.plans.map((plan) => (
                    <div
                      key={plan.title}
                      className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4"
                    >
                      <h4 className="text-xs font-bold text-[#0A0A0B]">
                        {plan.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                        {plan.coverage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
                <h3 className="border-b border-neutral-100 pb-4 text-sm font-bold text-[#0A0A0B]">
                  Team Building &amp; Employee Reimbursement
                </h3>
                <ul className="mt-5 space-y-2 text-xs text-neutral-600">
                  {policies.teamBuildingAndReimbursement.teamBuilding.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {policies.teamBuildingAndReimbursement.reimbursements.map((item) => (
                    <div
                      key={item.product}
                      className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4"
                    >
                      <p className="text-xs font-bold text-[#0A0A0B]">
                        {item.product}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                        {item.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 7S, Dress & Conduct */}
        {activeTab === 'conduct' && (
          <div role="tabpanel" className="animate-tab-panel mt-10 space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  7S Workplace &amp; Employee Safety Framework
                </h3>
                <span className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                  Shop-Floor Standard
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
                {policies.sevenS.map((item, idx) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA]/70 p-4 transition-colors hover:border-neutral-300 hover:bg-white"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#E30613]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-[#0A0A0B]">
                      {item.key}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-5">
                <h3 className="border-b border-neutral-100 pb-4 text-sm font-bold text-[#0A0A0B]">
                  Shop-Floor Dress &amp; ESD Policy
                </h3>
                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-neutral-700">
                  {policies.dressPolicy.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
                <h3 className="border-b border-neutral-100 pb-4 text-sm font-bold text-[#0A0A0B]">
                  Employee Conduct &amp; Campus Guidelines
                </h3>
                <ul className="mt-5 grid gap-3 text-xs leading-relaxed text-neutral-700 sm:grid-cols-2">
                  {policies.conduct.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2.5 rounded-xl border border-neutral-200/80 bg-[#F7F8FA]/70 p-3.5"
                    >
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
