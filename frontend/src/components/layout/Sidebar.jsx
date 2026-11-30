import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  MessageSquareText,
  Moon,
  Settings,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { DEMO_USER } from '../../data/demoData';

const MAIN_NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, end: true },
  { label: 'My Documents', to: '/documents', icon: FileText },
  { label: 'AI Chat', to: '/chat', icon: MessageSquareText },
  { label: 'Collections', to: '/collections', icon: FolderKanban },
  { label: 'Recent Activity', to: '/activity', icon: Activity },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { theme, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
    }`;

  const sidebarBody = (
    <div className="flex h-full flex-col justify-between bg-white px-3 py-4 dark:bg-zinc-900">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pb-5">
          <NavLink
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
                DocuMind AI
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                Intelligence Suite
              </span>
            </div>
          </NavLink>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Navigation */}
        <div className="space-y-1">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
            Workspace
          </p>
          <nav className="space-y-0.5" aria-label="Primary navigation">
            {MAIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onCloseMobile}
                  className={navLinkClass}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-zinc-800">
        <NavLink to="/help" onClick={onCloseMobile} className={navLinkClass}>
          <HelpCircle className="h-4 w-4 shrink-0" />
          <span>Help &amp; Support</span>
        </NavLink>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
        >
          <span className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Moon className="h-4 w-4 text-violet-400" />
            ) : (
              <Sun className="h-4 w-4 text-amber-500" />
            )}
            <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </span>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            {theme === 'dark' ? 'ON' : 'OFF'}
          </span>
        </button>

        {/* User Profile Card */}
        <NavLink
          to="/settings"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 transition-colors hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:bg-zinc-800"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
            {DEMO_USER.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-900 dark:text-zinc-100">
              {DEMO_USER.name}
            </p>
            <p className="truncate text-[11px] text-slate-500 dark:text-zinc-400">
              {DEMO_USER.plan}
            </p>
          </div>
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 lg:block dark:border-zinc-800">
        <div className="sticky top-0 h-screen">{sidebarBody}</div>
      </aside>

      {/* Mobile / Tablet Slide-over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-50 w-64 max-w-[80vw] border-r border-slate-200 shadow-xl dark:border-zinc-800">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
