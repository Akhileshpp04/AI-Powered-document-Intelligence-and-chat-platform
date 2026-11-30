import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Building2,
  Check,
  ChevronDown,
  FileText,
  HelpCircle,
  Menu,
  MessageSquareText,
  Moon,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { DEMO_USER } from '../../data/demoData';

export default function TopNav({ onOpenMobileMenu }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const {
    workspaces,
    activeWorkspace,
    setActiveWorkspace,
    documents,
    conversations,
    notifications,
    markAllNotificationsRead,
    globalSearch,
    setGlobalSearch,
    setActiveConversationId,
  } = useWorkspace();

  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setWorkspaceOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const trimmedSearch = globalSearch.trim().toLowerCase();
  const matchingDocs = trimmedSearch
    ? documents.filter((d) => d.fileName.toLowerCase().includes(trimmedSearch)).slice(0, 4)
    : [];
  const matchingChats = trimmedSearch
    ? conversations.filter((c) => c.title.toLowerCase().includes(trimmedSearch)).slice(0, 3)
    : [];

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-zinc-800 dark:bg-zinc-900/90"
    >
      {/* Left: Mobile Menu Button + Search */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 lg:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Global Search */}
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            value={globalSearch}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search documents, chats, or topics..."
            aria-label="Global workspace search"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-900"
          />

          {/* Quick Search Results Popover */}
          {searchFocused && trimmedSearch && (
            <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              {matchingDocs.length === 0 && matchingChats.length === 0 ? (
                <p className="px-4 py-3 text-xs text-slate-500 dark:text-zinc-400">
                  No documents or chats matched &ldquo;{globalSearch}&rdquo;.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                  {matchingDocs.length > 0 && (
                    <div className="p-2">
                      <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                        Documents
                      </p>
                      {matchingDocs.map((doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            navigate('/documents');
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                          <span className="truncate font-medium">{doc.fileName}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {matchingChats.length > 0 && (
                    <div className="p-2">
                      <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                        AI Conversations
                      </p>
                      {matchingChats.map((chat) => (
                        <button
                          key={chat.id}
                          type="button"
                          onClick={() => {
                            setActiveConversationId(chat.id);
                            setSearchFocused(false);
                            navigate('/chat');
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <MessageSquareText className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
                          <span className="truncate font-medium">{chat.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Workspace Selector + Theme + Notifications + Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Workspace Selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setWorkspaceOpen((o) => !o);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:px-3 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Building2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden max-w-[140px] truncate sm:inline">{activeWorkspace.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {workspaceOpen && (
            <div className="absolute right-0 top-11 z-40 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                Workspaces
              </p>
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => {
                    setActiveWorkspace(ws);
                    setWorkspaceOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-slate-100 dark:hover:bg-zinc-800"
                >
                  <div>
                    <p className="font-medium text-slate-800 dark:text-zinc-100">{ws.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                      {ws.plan} · {ws.members} {ws.members === 1 ? 'member' : 'members'}
                    </p>
                  </div>
                  {activeWorkspace.id === ws.id && (
                    <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick Theme Button (Desktop/Mobile convenience) */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((o) => !o);
              setWorkspaceOpen(false);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white dark:ring-zinc-900" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 z-40 w-80 rounded-xl border border-slate-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 dark:border-zinc-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                {notifications.map((item) => (
                  <div key={item.id} className="px-4 py-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-800 dark:text-zinc-100">
                        {item.title}
                      </span>
                      {item.unread && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />}
                    </div>
                    <p className="mt-0.5 text-slate-500 dark:text-zinc-400">{item.detail}</p>
                    <p className="mt-1 text-[10px] text-slate-400 dark:text-zinc-500">{item.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((o) => !o);
              setWorkspaceOpen(false);
              setNotifOpen(false);
            }}
            aria-label="Open profile menu"
            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white pl-1.5 pr-2.5 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-semibold text-white">
              {DEMO_USER.initials}
            </span>
            <span className="hidden text-xs font-medium text-slate-700 md:inline dark:text-zinc-200">
              {DEMO_USER.name}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-11 z-40 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="border-b border-slate-100 px-3 py-2 dark:border-zinc-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  {DEMO_USER.name}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-zinc-400">
                  {DEMO_USER.email}
                </p>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/settings');
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Settings className="h-3.5 w-3.5" />
                  <span>Workspace Settings</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/help');
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Help &amp; Documentation</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
