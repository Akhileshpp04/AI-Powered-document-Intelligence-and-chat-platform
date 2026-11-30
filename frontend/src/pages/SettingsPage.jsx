import { useState } from 'react';
import { CheckCircle2, Moon, RefreshCw, Server, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { DEMO_USER } from '../data/demoData';
import { API_BASE_URL, fetchServiceOverview } from '../services/api';
import Badge from '../components/common/Badge';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { activeWorkspace, backendStatus, refreshBackendHealth } = useWorkspace();
  const [rootPayload, setRootPayload] = useState(null);
  const [loadingRoot, setLoadingRoot] = useState(false);

  const handleTestRoot = async () => {
    setLoadingRoot(true);
    try {
      const data = await fetchServiceOverview();
      setRootPayload(data);
    } catch {
      setRootPayload({ error: 'Could not reach GET / on FastAPI backend.' });
    } finally {
      setLoadingRoot(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
          Manage appearance, workspace details, and backend API connectivity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile & Workspace */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Account &amp; Workspace
            </h2>
            <Badge variant="indigo">{activeWorkspace.plan}</Badge>
          </div>
          <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
              {DEMO_USER.initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                {DEMO_USER.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                {DEMO_USER.email} · {DEMO_USER.role}
              </p>
            </div>
          </div>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-zinc-800">
              <dt className="text-slate-500 dark:text-zinc-400">Active Workspace</dt>
              <dd className="font-medium text-slate-900 dark:text-zinc-100">
                {activeWorkspace.name}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500 dark:text-zinc-400">Authentication Status</dt>
              <dd className="font-medium text-slate-700 dark:text-zinc-300">
                JWT Auth planned for Module 2
              </dd>
            </div>
          </dl>
        </section>

        {/* Appearance */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Appearance
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            Choose between Light and Dark themes for your workspace.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                theme === 'light'
                  ? 'border-indigo-500 bg-indigo-50/70 text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sun className="h-4 w-4 text-amber-500" />
                <span className="text-xs font-semibold">Light Mode</span>
              </div>
              {theme === 'light' && <CheckCircle2 className="h-4 w-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                theme === 'dark'
                  ? 'border-indigo-500 bg-indigo-50/70 text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Moon className="h-4 w-4 text-violet-400" />
                <span className="text-xs font-semibold">Dark Mode</span>
              </div>
              {theme === 'dark' && <CheckCircle2 className="h-4 w-4 text-indigo-400" />}
            </button>
          </div>
        </section>
      </div>

      {/* Live FastAPI Backend Diagnostics */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <Server className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Backend API Connection ({API_BASE_URL})
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Real-time diagnostics against FastAPI <code>GET /</code> and{' '}
                <code>GET /health</code>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refreshBackendHealth}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Check /health
            </button>
            <button
              type="button"
              onClick={handleTestRoot}
              disabled={loadingRoot}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              Test GET /
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              GET /health Response
            </p>
            <pre className="mt-2 overflow-x-auto font-mono text-[11px] text-slate-700 dark:text-zinc-300">
              {JSON.stringify(
                backendStatus.data || { status: backendStatus.state },
                null,
                2
              )}
            </pre>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              GET / Response
            </p>
            <pre className="mt-2 overflow-x-auto font-mono text-[11px] text-slate-700 dark:text-zinc-300">
              {rootPayload
                ? JSON.stringify(rootPayload, null, 2)
                : 'Click "Test GET /" to inspect the live FastAPI root payload.'}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
