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
  { id: 'time', label: 'Time Office & Leave', icon: Clock },
  { id: 'performance', label: 'Performance, Pay & Promotion', icon: TrendingUp },
  { id: 'benefits', label: 'Rewards, Insurance & Benefits', icon: Award },
  { id: 'conduct', label: '7S, Dress & Conduct', icon: ShieldCheck },
];

export default function PoliciesAndCulture({ policies }) {
  const [activeTab, setActiveTab] = useState('time');

  return (
    <section id="policies" className="bg-[#F7F8FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span
              className="inline-block h-2 w-2 bg-[#E30613]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
            />
            On-Roll Policies, Benefits &amp; Workplace Standards
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
            People, Policies &amp; Operational Discipline.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            Transparent working norms, merit-driven performance reviews,
            employee welfare benefits, and 7S shop-floor standards across ISMARTU
            India.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#0A0A0B] text-white shadow-sm'
                    : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:text-[#0A0A0B]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#E30613]' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Time Office & Leave */}
        {activeTab === 'time' && (
          <div className="animate-tab-panel mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0B]">
                <Clock className="h-4 w-4 text-[#E30613]" />
                Time Office Policy (Working Hours &amp; Norms)
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0A0A0B] text-white">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Department</th>
                      <th className="px-3.5 py-2.5 font-semibold">Day Shift</th>
                      <th className="px-3.5 py-2.5 font-semibold">Night Shift</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white">
                    {policies.timeOffice.shifts.map((shift) => (
                      <tr key={shift.department}>
                        <td className="px-3.5 py-2.5 font-semibold text-[#0A0A0B]">
                          {shift.department}
                        </td>
                        <td className="px-3.5 py-2.5 text-neutral-600">{shift.day}</td>
                        <td className="px-3.5 py-2.5 text-neutral-600">{shift.night}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 space-y-3">
                {policies.timeOffice.norms.map((norm) => (
                  <div
                    key={norm.label}
                    className="flex items-start justify-between gap-4 rounded-lg bg-[#F7F8FA] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[#0A0A0B]">{norm.label}</span>
                    <span className="text-right text-neutral-700">{norm.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0B]">
                  <CalendarDays className="h-4 w-4 text-[#E30613]" />
                  Working Days &amp; Leave Policy
                </div>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                  {policies.workingDaysAndLeave.workingDays}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {policies.workingDaysAndLeave.leaves.map((leave) => (
                  <div
                    key={leave.title}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                  >
                    <h4 className="text-sm font-bold text-[#0A0A0B]">{leave.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600">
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
          <div className="animate-tab-panel mt-8 space-y-6">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-7">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Performance Review &amp; Bell Curve Distribution
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-neutral-600">
                  {policies.performanceReview.cycles.map((cycle) => (
                    <li key={cycle} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                      <span>{cycle}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 overflow-x-auto rounded-xl border border-neutral-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0A0A0B] text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Rating</th>
                        <th className="px-3.5 py-2.5 font-semibold">Definition</th>
                        <th className="px-3.5 py-2.5 font-semibold">Score</th>
                        <th className="px-3.5 py-2.5 font-semibold">Population</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 bg-white">
                      {policies.performanceReview.bellCurve.map((row) => (
                        <tr key={row.rating}>
                          <td className="px-3.5 py-2.5 font-mono font-bold text-[#E30613]">
                            {row.rating}
                          </td>
                          <td className="px-3.5 py-2.5 text-neutral-700">
                            {row.definition}
                          </td>
                          <td className="px-3.5 py-2.5 font-medium text-[#0A0A0B]">
                            {row.score}
                          </td>
                          <td className="px-3.5 py-2.5 font-semibold text-[#0A0A0B]">
                            {row.population}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                  <h3 className="text-sm font-bold text-[#0A0A0B]">
                    Compensation Structure Highlights
                  </h3>
                  <div className="mt-4 space-y-4">
                    {policies.compensation.map((block) => (
                      <div
                        key={block.title}
                        className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                      >
                        <h4 className="text-xs font-bold tracking-wider text-[#0A0A0B] uppercase">
                          {block.title}
                        </h4>
                        <ul className="mt-2 space-y-1 text-xs text-neutral-600">
                          {block.points.map((pt) => (
                            <li key={pt}>• {pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                  <h3 className="text-sm font-bold text-[#0A0A0B]">
                    Promotion Policy Highlights
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-[#F7F8FA] p-3">
                      <span className="text-neutral-500">Minimum Tenure</span>
                      <p className="mt-0.5 font-bold text-[#0A0A0B]">
                        {policies.promotion.minTenure}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] p-3">
                      <span className="text-neutral-500">Eligibility</span>
                      <p className="mt-0.5 font-bold text-[#0A0A0B]">
                        {policies.promotion.minRating}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1 text-xs text-neutral-600">
                    <p className="font-semibold text-[#0A0A0B]">Promotion Velocity:</p>
                    {policies.promotion.velocity.map((v) => (
                      <p key={v}>• {v}</p>
                    ))}
                    <p className="pt-1 text-neutral-500">
                      {policies.promotion.conductRule}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Rewards, Insurance & Benefits */}
        {activeTab === 'benefits' && (
          <div className="animate-tab-panel mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-6">
              <h3 className="text-sm font-bold text-[#0A0A0B]">
                Reward &amp; Recognition (R&amp;R) Policy
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {policies.rewards.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                  >
                    <h4 className="text-xs font-bold tracking-wider text-[#E30613] uppercase">
                      {group.category}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-700">
                      {group.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0A0A0B]">
                    Mediclaim &amp; Insurance Coverage
                  </h3>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {policies.insurance.eligibility}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {policies.insurance.plans.map((plan) => (
                    <div
                      key={plan.title}
                      className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                    >
                      <h4 className="text-xs font-bold text-[#0A0A0B]">{plan.title}</h4>
                      <p className="mt-1.5 text-xs text-neutral-600">{plan.coverage}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Team Building &amp; Employee Reimbursement
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-neutral-600">
                  {policies.teamBuildingAndReimbursement.teamBuilding.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {policies.teamBuildingAndReimbursement.reimbursements.map((item) => (
                    <div
                      key={item.product}
                      className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5"
                    >
                      <p className="text-xs font-bold text-[#0A0A0B]">{item.product}</p>
                      <p className="mt-1 text-xs text-neutral-600">{item.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 7S, Dress & Conduct */}
        {activeTab === 'conduct' && (
          <div className="animate-tab-panel mt-8 space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-bold text-[#0A0A0B]">
                7S Workplace &amp; Employee Safety Framework
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
                {policies.sevenS.map((item, idx) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                  >
                    <span className="font-mono text-xs font-bold text-[#E30613]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-[#0A0A0B]">{item.key}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-5">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Shop-Floor Dress &amp; ESD Policy
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-neutral-700">
                  {policies.dressPolicy.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-7">
                <h3 className="text-sm font-bold text-[#0A0A0B]">
                  Employee Conduct &amp; Campus Guidelines
                </h3>
                <ul className="mt-4 grid gap-2.5 text-xs leading-relaxed text-neutral-700 sm:grid-cols-2">
                  {policies.conduct.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2 rounded-lg bg-[#F7F8FA] p-3"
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
