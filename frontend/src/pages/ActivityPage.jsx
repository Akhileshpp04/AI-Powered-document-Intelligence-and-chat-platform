import { useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, MessageSquareText, Upload } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

const TYPE_FILTERS = ['all', 'upload', 'chat', 'complete', 'error'];

const ICON_MAP = {
  upload: { icon: Upload, style: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' },
  chat: { icon: MessageSquareText, style: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400' },
  complete: { icon: CheckCircle2, style: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' },
  error: { icon: AlertTriangle, style: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400' },
};

export default function ActivityPage() {
  const { activities } = useWorkspace();
  const [filter, setFilter] = useState('all');

  const items = activities.filter(
    (item) => filter === 'all' || item.type === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
            Recent Activity
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Chronological log of document uploads, indexing events, and chat queries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
          {TYPE_FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                filter === key
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <Activity className="mx-auto h-8 w-8 text-slate-300 dark:text-zinc-600" />
          <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-zinc-100">
            No activity recorded yet
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            Upload your first PDF in My Documents to see activity events here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {items.map((event) => {
            const meta = ICON_MAP[event.type] || ICON_MAP.upload;
            const Icon = meta.icon;
            return (
              <div key={event.id} className="flex items-start gap-4 p-5">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.style}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                    {event.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                    {event.description}
                  </p>
                </div>
                <div className="shrink-0 text-right text-[11px] text-slate-400 dark:text-zinc-500">
                  <p>{event.timestamp}</p>
                  <p className="mt-0.5 font-medium text-slate-500 dark:text-zinc-400">
                    {event.actor}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
