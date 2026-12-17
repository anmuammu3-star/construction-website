import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  Wrench,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { useAdminAuth } from '@/features/auth/useAdminAuth';
import { cn } from '@/lib/utils/cn';

const ADMIN_NAV_LINKS = [
  { label: 'Overview & Analytics', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Projects & Media', to: '/admin/projects', icon: FolderKanban, end: false },
  { label: 'Services', to: '/admin/services', icon: Wrench, end: false },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote, end: false },
  { label: 'Insights & Blog', to: '/admin/insights', icon: FileText, end: false },
  { label: 'Enquiries', to: '/admin/inquiries', icon: Mail, end: false },
  { label: 'Career Applications', to: '/admin/careers', icon: Briefcase, end: false },
  { label: 'Contact & Content', to: '/admin/settings', icon: Settings, end: false },
] as const;

export function AdminLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const { session, signOut } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navList = (
    <nav aria-label="Admin dashboard navigation" className="flex flex-col gap-1">
      {ADMIN_NAV_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex min-h-[42px] items-center gap-3 rounded-[var(--radius-xs)] px-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-slate text-white'
                  : 'text-graphite hover:bg-surface hover:text-charcoal',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas text-charcoal">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-elevated">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle admin sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] border border-hairline text-charcoal lg:hidden cursor-pointer"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div className="flex items-center gap-2.5">
              <Building2 className="h-4 w-4 text-slate" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-[0.05em]">
                {BRAND_CONFIG.name} · CMS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-muted sm:inline">
              {session.email} ({session.profile?.role ?? 'admin'})
            </span>
            <Link
              to="/"
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-xs)] border border-hairline px-3 text-xs font-medium text-charcoal transition-colors hover:border-slate hover:text-slate"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-xs)] border border-hairline-strong px-3 text-xs font-medium text-charcoal transition-colors hover:border-slate hover:text-slate cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden border-r border-hairline bg-elevated p-5 lg:col-span-3 lg:block xl:col-span-2">
          <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
            MANAGEMENT CONSOLE
          </p>
          {navList}
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="border-b border-hairline bg-elevated p-4 lg:hidden">{navList}</div>
        )}

        {/* Main Workspace */}
        <main className="min-w-0 p-5 sm:p-8 lg:col-span-9 xl:col-span-10">
          <div className="mb-8 border-b border-hairline pb-5">
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-charcoal sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-graphite">{subtitle}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
