import { Info, RefreshCw } from 'lucide-react';
import { DEMO_METADATA } from '../../data/demoData';
import { useWorkspace } from '../../context/WorkspaceContext';

export default function DemoBanner({ compact = false }) {
  const { backendStatus, refreshBackendHealth } = useWorkspace();

  const statusIndicator =
    backendStatus.state === 'online'
      ? {
          dot: 'bg-emerald-500',
          label: 'FastAPI Backend Connected (/health: healthy)',
        }
      : backendStatus.state === 'checking'
        ? {
            dot: 'bg-amber-500 animate-pulse',
            label: 'Checking FastAPI Backend...',
          }
        : {
            dot: 'bg-slate-400',
            label: 'Backend Offline (UI running in standalone demo mode)',
          };

  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-indigo-200/70 bg-indigo-50/70 px-4 text-xs text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-zinc-300 ${
        compact ? 'py-2.5' : 'py-3'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:items-center">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 sm:mt-0 dark:text-indigo-400" />
        <p>
          <span className="font-semibold text-indigo-700 dark:text-indigo-300">
            {DEMO_METADATA.label}:
          </span>{' '}
          {DEMO_METADATA.notice}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          <span className={`h-2 w-2 rounded-full ${statusIndicator.dot}`} />
          {statusIndicator.label}
        </span>
        <button
          type="button"
          onClick={refreshBackendHealth}
          title="Refresh backend /health status"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${backendStatus.state === 'checking' ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </div>
  );
}
