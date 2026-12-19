import { CheckCircle2, Database, KeyRound, LogOut, ShieldCheck, Info } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  ADMIN_EMAIL,
  FIREBASE_PROJECT_ID,
  FIRESTORE_DATABASE_ID,
  STORAGE_BUCKET,
} from '../../lib/firebase';

interface AdminSecurityTabProps {
  user: User;
  onSignOut: () => void;
}

export function AdminSecurityTab({ user, onSignOut }: AdminSecurityTabProps) {
  const provider =
    user.providerData?.[0]?.providerId === 'google.com'
      ? 'Google OAuth'
      : user.providerData?.[0]?.providerId === 'password'
        ? 'Email & Password'
        : 'Firebase Auth';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Account &amp; Security Settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Review your active administrator session and security configuration.
        </p>
      </div>

      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Admin'}
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-2xl border border-[#38BDF8]/30 object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/15 font-display text-lg font-bold text-white">
                AD
              </div>
            )}
            <div>
              <p className="font-display text-lg font-semibold text-white">
                {user.displayName || 'Danova Administrator'}
              </p>
              <p className="text-sm text-[#38BDF8]">{user.email}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Sign-in method: {provider} · Verified email:{' '}
                {user.emailVerified ? 'Yes' : 'No'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
          >
            <LogOut className="h-4 w-4" />
            Sign Out Securely
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
          <Database className="h-5 w-5 text-[#38BDF8]" />
          Connected Firebase Database
        </h3>
        <dl className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#060A18] p-3.5">
            <dt className="text-slate-400">Project ID</dt>
            <dd className="mt-1 font-mono text-slate-100 break-all">{FIREBASE_PROJECT_ID}</dd>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#060A18] p-3.5">
            <dt className="text-slate-400">Storage Bucket</dt>
            <dd className="mt-1 font-mono text-slate-100 break-all">{STORAGE_BUCKET}</dd>
          </div>
          <div className="rounded-xl border border-[#38BDF8]/25 bg-[#060A18] p-3.5 sm:col-span-2">
            <dt className="text-slate-400">Named Firestore Database ID (select this in Firebase Console)</dt>
            <dd className="mt-1 font-mono text-[#7DD3FC] break-all">{FIRESTORE_DATABASE_ID}</dd>
          </div>
        </dl>
        <p className="text-xs leading-relaxed text-slate-400">
          Collections used by this app: <span className="font-mono text-slate-200">cms_projects</span>,{' '}
          <span className="font-mono text-slate-200">cms_testimonials</span>,{' '}
          <span className="font-mono text-slate-200">enquiries</span>,{' '}
          <span className="font-mono text-slate-200">media_assets</span>, and{' '}
          <span className="font-mono text-slate-200">site_content/settings</span>.
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#0B132B] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          Active Protection Safeguards
        </h3>
        <ul className="space-y-3 text-sm text-slate-300">
          {[
            `Server-enforced database rules only allow the verified account (${ADMIN_EMAIL}) to create, edit, or delete portfolio projects, testimonials, media records, or site copy.`,
            'No public sign-up or admin account creation exists on the website.',
            'Draft projects and draft testimonials are hidden from public visitors and public queries.',
            'Public contact enquiries are write-only for visitors — only the administrator can read, update, or delete submitted messages.',
            'The control panel route is completely omitted from the public header, navigation, homepage, and footer.',
          ].map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span className="text-xs leading-relaxed sm:text-sm">{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-sky-400/25 bg-[#0A1633] p-6 space-y-4">
        <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-[#38BDF8]" />
          Optional Console Settings
        </h3>
        <div className="space-y-3 text-xs leading-relaxed text-slate-300">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            <p>
              <strong className="text-white">Email &amp; Password Login:</strong> Google OAuth works
              immediately. If you also want to sign in with an email and password, enable the
              Email/Password sign-in provider in Firebase Authentication Console and create a single
              account for <span className="font-mono text-[#7DD3FC]">{ADMIN_EMAIL}</span>. Remember
              to verify the email address so database rules allow access.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            <p>
              <strong className="text-white">Direct Image Uploads (Firebase Storage):</strong> Open
              Firebase Console → Build → Storage → click <em>Get started</em> to create the{' '}
              <span className="font-mono text-slate-200">{STORAGE_BUCKET}</span> bucket (Firebase
              may require the Blaze plan, which still includes a free tier), then publish{' '}
              <span className="font-mono text-slate-200">storage.rules</span> under Storage → Rules.
              External image links work immediately.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
            <p>
              <strong className="text-white">Email Alerts for New Enquiries:</strong> Every contact
              form submission is safely saved in the database and appears live in Contact Enquiries.
              If you also want automatic email alerts sent to your inbox, install the Firebase
              “Trigger Email” extension or connect a webhook from the Console.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
