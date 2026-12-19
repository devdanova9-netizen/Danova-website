import { useCallback, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowLeft,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  MessageSquareQuote,
  Settings,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  parseReadableError,
  subscribeAdminEnquiries,
  subscribeAdminMedia,
  subscribeAdminProjects,
  subscribeAdminTestimonials,
} from '../../lib/cmsService';
import { ADMIN_EMAIL, auth, isAuthorizedAdmin } from '../../lib/firebase';
import type {
  CmsProjectRecord,
  CmsTestimonialRecord,
  ContactEnquiryRecord,
  MediaAssetRecord,
} from '../../types/cms';
import { DanovaLogo } from '../DanovaLogo';
import { AdminContentTab } from './AdminContentTab';
import { AdminEnquiriesTab } from './AdminEnquiriesTab';
import { AdminMediaTab } from './AdminMediaTab';
import { AdminOverview, type AdminSectionId } from './AdminOverview';
import { AdminProjectsTab } from './AdminProjectsTab';
import { AdminSecurityTab } from './AdminSecurityTab';
import { AdminTestimonialsTab } from './AdminTestimonialsTab';
import { ToastStack, type ToastMessage } from './AdminUi';

interface AdminPortalProps {
  onExitToSite: () => void;
}

export function AdminPortal({ onExitToSite }: AdminPortalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AdminSectionId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Login form state
  const [loginTab, setLoginTab] = useState<'google' | 'password'>('google');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');

  // Live CMS state
  const [projects, setProjects] = useState<CmsProjectRecord[]>([]);
  const [testimonials, setTestimonials] = useState<CmsTestimonialRecord[]>([]);
  const [enquiries, setEnquiries] = useState<ContactEnquiryRecord[]>([]);
  const [media, setMedia] = useState<MediaAssetRecord[]>([]);

  // Quick-create triggers from Overview
  const [projectCreateNonce, setProjectCreateNonce] = useState(0);
  const [testimonialCreateNonce, setTestimonialCreateNonce] = useState(0);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const notify = useCallback((kind: ToastMessage['kind'], text: string) => {
    const cleanText = kind === 'error' ? parseReadableError(text) : text;
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, kind, text: cleanText }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  useEffect(() => {
    document.title = 'Danova Control Panel';
    const meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      const tag = document.createElement('meta');
      tag.name = 'robots';
      tag.content = 'noindex, nofollow';
      document.head.appendChild(tag);
    }
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const authorized = isAuthorizedAdmin(user);

  useEffect(() => {
    if (!authorized) return;
    const onErr = (err: Error) => {
      notify('error', err.message || 'Database connection error.');
    };
    const u1 = subscribeAdminProjects(setProjects, onErr);
    const u2 = subscribeAdminTestimonials(setTestimonials, onErr);
    const u3 = subscribeAdminEnquiries(setEnquiries, onErr);
    const u4 = subscribeAdminMedia(setMedia, onErr);
    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, [authorized, notify]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthInfo('');
    setAuthBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      if (!isAuthorizedAdmin(res.user)) {
        setAuthError(
          `Access restricted. Signed in as ${res.user.email || 'unknown account'}, which is not the authorized Danova administrator.`
        );
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in cancelled.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `This domain (${window.location.hostname}) is not authorized for Google Sign-In yet. Add "${window.location.hostname}" under Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Sign-in popup was blocked by the browser. Please allow popups for this site and try again.');
      } else {
        setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    if (!emailInput.trim() || !passwordInput) {
      setAuthError('Please enter your email address and password.');
      return;
    }
    setAuthBusy(true);
    try {
      await signInWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
      setPasswordInput('');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'Email/Password sign-in is not yet enabled in Firebase Console. Use Google sign-in or enable Email/Password under Authentication → Sign-in method.'
        );
      } else if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setAuthError('Invalid email or password.');
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Too many attempts. Please wait a moment and try again.');
      } else {
        setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordReset = async () => {
    setAuthError('');
    setAuthInfo('');
    if (!emailInput.trim()) {
      setAuthError('Enter your administrator email address above first.');
      return;
    }
    setAuthBusy(true);
    try {
      await sendPasswordResetEmail(auth, emailInput.trim());
      setAuthInfo('If that account exists and password auth is enabled, a reset link has been sent.');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/operation-not-allowed') {
        setAuthError('Email/Password authentication is not enabled in Firebase Console yet.');
      } else {
        setAuthError(err instanceof Error ? err.message : 'Could not send reset email.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setProjects([]);
    setTestimonials([]);
    setEnquiries([]);
    setMedia([]);
    setActiveTab('overview');
  };

  const unreadCount = enquiries.filter((e) => e.status === 'new').length;

  // Loading gate
  if (!authReady) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#060A18] text-slate-300">
        <Loader2 className="h-7 w-7 animate-spin text-[#38BDF8]" />
        <p className="mt-3 text-xs font-medium text-slate-400">Verifying administrator session…</p>
      </div>
    );
  }

  // Signed in, but NOT authorized admin
  if (user && !authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060A18] px-6 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-[#0B132B] p-8 text-center shadow-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/35 bg-rose-500/10 text-rose-400">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="font-display mt-5 text-2xl font-bold">Access Denied</h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            You are signed in as{' '}
            <span className="font-semibold text-white">{user.email || 'an unverified account'}</span>
            {!user.emailVerified && user.email ? ' (email not verified)' : ''}. This control panel is
            restricted exclusively to the verified founder account.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="danova-gradient-btn cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              Sign Out &amp; Switch Account
            </button>
            <button
              type="button"
              onClick={onExitToSite}
              className="cursor-pointer rounded-xl border border-white/15 px-5 py-2.5 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white"
            >
              Return to Danova Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Unauthenticated login screen
  if (!user) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060A18] px-6 py-12 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-18%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px]"
        />
        <div className="relative w-full max-w-md rounded-3xl border border-white/12 bg-[#0B132B]/95 p-8 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col items-center text-center">
            <DanovaLogo />
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-semibold text-[#7DD3FC]">
              <Lock className="h-3 w-3" />
              Private Administrator Portal
            </div>
            <h1 className="font-display mt-3 text-2xl font-bold text-white">Sign in to Danova CMS</h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Authorized founder access only. Public registration is disabled.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#060A18] p-1">
            <button
              type="button"
              onClick={() => {
                setLoginTab('google');
                setAuthError('');
                setAuthInfo('');
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-colors ${
                loginTab === 'google'
                  ? 'bg-[#38BDF8] text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Google Account
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginTab('password');
                setAuthError('');
                setAuthInfo('');
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-colors ${
                loginTab === 'password'
                  ? 'bg-[#38BDF8] text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Email &amp; Password
            </button>
          </div>

          {authError && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-rose-200"
            >
              {authError}
            </div>
          )}

          {authInfo && (
            <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-200">
              {authInfo}
            </div>
          )}

          {loginTab === 'google' ? (
            <div className="mt-6 space-y-4">
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="danova-gradient-btn flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 disabled:opacity-50"
              >
                {authBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                Continue with Google
              </button>
              <p className="text-center text-[11px] text-slate-400">
                Sign in with <span className="font-mono text-slate-200">{ADMIN_EMAIL}</span>
              </p>
            </div>
          ) : (
            <form onSubmit={handlePasswordSignIn} className="mt-5 space-y-4">
              <label className="block text-xs font-medium text-slate-300">
                Administrator Email
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={ADMIN_EMAIL}
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]"
                />
              </label>
              <label className="block text-xs font-medium text-slate-300">
                Password
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoComplete="current-password"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#060A18] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8]"
                />
              </label>
              <button
                type="submit"
                disabled={authBusy}
                className="danova-gradient-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {authBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                Sign In
              </button>
              <button
                type="button"
                disabled={authBusy}
                onClick={handlePasswordReset}
                className="w-full cursor-pointer text-center text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
              >
                Forgot password? Send reset link
              </button>
            </form>
          )}

          <div className="mt-7 border-t border-white/[0.08] pt-5 text-center">
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to public website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated & Authorized Admin Workspace
  const navItems: {
    id: AdminSectionId;
    label: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
    { id: 'projects', label: 'Portfolio Management', Icon: FolderKanban },
    { id: 'testimonials', label: 'Testimonials', Icon: MessageSquareQuote },
    { id: 'messages', label: 'Client Messages', Icon: MessageSquare, badge: unreadCount || undefined },
    { id: 'enquiries', label: 'Contact Enquiries', Icon: Inbox, badge: unreadCount || undefined },
    { id: 'media', label: 'Media Library', Icon: ImageIcon },
    { id: 'content', label: 'Website Content', Icon: Settings },
    { id: 'security', label: 'Account & Security', Icon: ShieldCheck },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 pb-5 border-b border-white/[0.08]">
          <div>
            <DanovaLogo />
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
              Control Panel
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="cursor-pointer text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin sections" className="mt-4 space-y-1">
          {navItems.map(({ id, label, Icon, badge }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#38BDF8]/15 text-white border border-[#38BDF8]/30'
                    : 'text-slate-300 border border-transparent hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${active ? 'text-[#38BDF8]' : 'text-slate-400'}`} />
                  {label}
                </span>
                {badge !== undefined && badge > 0 && (
                  <span className="rounded-full bg-[#38BDF8] px-2 py-0.5 text-[10px] font-bold text-slate-950">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/[0.08] pt-4">
        <div className="px-2">
          <p className="truncate text-xs font-semibold text-white">{user.displayName || 'Founder'}</p>
          <p className="truncate text-[11px] text-slate-400">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={onExitToSite}
          className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:border-[#38BDF8]/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          View Public Website
        </button>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060A18] text-[#EEF2FF] lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-white/[0.08] lg:bg-[#080D20]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <>
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs lg:hidden"
          />
          <aside className="fixed top-0 left-0 bottom-0 z-50 w-72 border-r border-white/10 bg-[#080D20] lg:hidden">
            {renderSidebarContent()}
          </aside>
        </>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#060A18]/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-slate-200 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <p className="font-display text-sm font-semibold text-white">
              {navItems.find((n) => n.id === activeTab)?.label}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('enquiries')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-semibold text-[#7DD3FC]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {unreadCount} new
              </button>
            )}
            <button
              type="button"
              onClick={onExitToSite}
              className="hidden cursor-pointer rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-[#38BDF8]/50 hover:text-white sm:inline-flex"
            >
              Open Site
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          {activeTab === 'overview' && (
            <AdminOverview
              projects={projects}
              testimonials={testimonials}
              enquiries={enquiries}
              media={media}
              onNavigate={setActiveTab}
              onCreateProject={() => {
                setActiveTab('projects');
                setProjectCreateNonce((n) => n + 1);
              }}
              onCreateTestimonial={() => {
                setActiveTab('testimonials');
                setTestimonialCreateNonce((n) => n + 1);
              }}
            />
          )}
          {activeTab === 'projects' && (
            <AdminProjectsTab
              cmsProjects={projects}
              media={media}
              openCreateNonce={projectCreateNonce}
              notify={notify}
            />
          )}
          {activeTab === 'testimonials' && (
            <AdminTestimonialsTab
              testimonials={testimonials}
              media={media}
              openCreateNonce={testimonialCreateNonce}
              notify={notify}
            />
          )}
          {(activeTab === 'messages' || activeTab === 'enquiries') && (
            <AdminEnquiriesTab mode={activeTab} enquiries={enquiries} notify={notify} />
          )}
          {activeTab === 'media' && <AdminMediaTab media={media} notify={notify} />}
          {activeTab === 'content' && (
            <AdminContentTab cmsProjects={projects} notify={notify} />
          )}
          {activeTab === 'security' && (
            <AdminSecurityTab user={user} onSignOut={handleSignOut} />
          )}
        </main>
      </div>

      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
