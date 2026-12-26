import {
  ArrowLeft,
  Bell,
  Camera,
  Database,
  FileText,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';

const EFFECTIVE_DATE = 'December 24, 2026';

export default function PrivacyPolicyPage({ onBackHome }) {
  return (
    <div className="animate-fade-up bg-neutral-50 pb-20">
      {/* Dark Hero Banner */}
      <section className="bg-[#0A0A0B] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="mt-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
              Legal &amp; Compliance
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Privacy Policy — ISMARTU Internal Applications
            </h1>
            <p className="mt-3 text-sm text-neutral-400">
              Effective Date: <span className="font-medium text-neutral-200">{EFFECTIVE_DATE}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto mt-10 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* 1. Scope & Audience */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0B]">1. Scope &amp; Audience</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              This Privacy Policy describes how <strong>ISMARTU</strong> (&ldquo;ISMARTU INDIA Private
              Limited&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects,
              uses, stores, and protects information within ISMARTU&rsquo;s internal mobile and web
              applications, including <strong>ISMARTU xHR</strong>, operations, quality assurance,
              and warehouse management tools (collectively, the &ldquo;Internal Applications&rdquo;).
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Access to these Internal Applications is restricted strictly to authorized ISMARTU
              employees, contractors, and designated company personnel. They are not intended for
              use by the general public.
            </p>
          </article>

          {/* 2. Information We Collect */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                <Database className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0B]">2. Information We Collect</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Depending on your role and the specific Internal Application you use, we may collect
              the following categories of information:
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0B]">
                  <UserCheck className="h-4 w-4 text-[#E30613]" />
                  Employee &amp; Account Data
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Full name, employee ID, work email address, phone number, department,
                  designation/role, and authentication credentials managed through ISMARTU&rsquo;s
                  enterprise directory.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0B]">
                  <FileText className="h-4 w-4 text-[#E30613]" />
                  Workplace &amp; HR Data
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Attendance and check-in/check-out logs, leave and regularization requests, shift
                  schedules, approvals, and internal operational, quality, or warehouse form records.
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:col-span-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0B]">
                  <Camera className="h-4 w-4 text-[#E30613]" />
                  Device Permissions (Used Only When Required by a Feature)
                </div>
                <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                    <span>
                      <strong className="text-neutral-900">Location:</strong> Used only when
                      performing geofenced attendance check-ins, site visits, or dispatch/logistics
                      verification.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                    <span>
                      <strong className="text-neutral-900">Camera &amp; Photo Library:</strong> Used
                      for QR/barcode scanning, quality inspection photos, employee profile images,
                      and HR/operational document uploads.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                    <span>
                      <strong className="text-neutral-900">Push Notifications:</strong> Used to
                      deliver work alerts, shift updates, leave/expense approval statuses, and
                      security notices.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:col-span-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0B]">
                  <ShieldCheck className="h-4 w-4 text-[#E30613]" />
                  Technical &amp; Diagnostic Logs
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  App version, device model, operating system version, IP/session timestamps, and
                  crash or error diagnostics collected strictly for security auditing, access
                  control, and troubleshooting.
                </p>
              </div>
            </div>
          </article>

          {/* 3. How We Use Information */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#0A0A0B]">3. How We Use Information</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Information collected through ISMARTU Internal Applications is used strictly for
              legitimate internal business, human resources, and operational purposes, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              <li>Authenticating authorized employees and enforcing role-based access controls.</li>
              <li>
                Managing attendance, leave, shift scheduling, approvals, and workplace workflows.
              </li>
              <li>
                Supporting manufacturing, quality assurance, inventory, and warehouse operations.
              </li>
              <li>
                Maintaining application security, preventing unauthorized access, and resolving
                technical issues.
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-[#E30613]/20 bg-[#E30613]/5 p-4 text-sm leading-relaxed text-neutral-800">
              <strong className="text-[#0A0A0B]">No Sale or Advertising Use:</strong> ISMARTU{' '}
              <strong>does NOT sell</strong> employee or user data to third parties, and{' '}
              <strong>does NOT use</strong> any collected information for third-party advertising,
              marketing profiles, or cross-app tracking.
            </div>
          </article>

          {/* 4. Data Sharing & Security */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                <Lock className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0B]">4. Data Sharing &amp; Security</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Access to internal data is restricted to authorized ISMARTU personnel (such as HR, IT
              administrators, and relevant line managers) and trusted, confidential enterprise
              infrastructure providers operating under strict data-protection obligations.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
              All data transmitted between your device and ISMARTU servers is protected using
              encrypted <strong>HTTPS/TLS</strong> connections, and stored data is safeguarded with
              role-based access controls, authentication checks, and regular security monitoring.
            </p>
          </article>

          {/* 5. Data Retention & Deletion Requests */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613]/10 text-[#E30613]">
                <Trash2 className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0B]">
                5. Data Retention &amp; Deletion Requests
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Employee and operational data is retained for the duration of your employment or
              engagement with ISMARTU and for any additional period required by applicable labor,
              tax, or statutory compliance laws.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Authorized employees may request access to, correction of, or deletion of their
              personal data (subject to statutory and company record-keeping obligations) by
              contacting ISMARTU HR &amp; App Support using the email address below or through
              internal HR channels.
            </p>
          </article>

          {/* 6. Contact & App Support */}
          <article className="rounded-2xl border border-neutral-200 bg-[#0A0A0B] p-6 text-white shadow-xs sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E30613] text-white">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">6. Contact &amp; App Support</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              If you have questions about this Privacy Policy, device permissions, or data requests
              for <strong>ISMARTU xHR</strong> or any other ISMARTU Internal Application, please
              contact:
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-neutral-200 sm:flex-row sm:items-center sm:gap-6">
              <div>
                <span className="text-neutral-400">Company:</span>{' '}
                <strong className="text-white">ISMARTU</strong> (ISMARTU INDIA Private Limited)
              </div>
              <div>
                <span className="text-neutral-400">Support Email:</span>{' '}
                <a
                  href="mailto:hr-support@ismartu.com"
                  className="font-semibold text-[#E30613] underline-offset-4 hover:underline"
                >
                  hr-support@ismartu.com
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
