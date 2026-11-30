import { useWorkspace } from '../../context/WorkspaceContext';
import { DEMO_UPLOAD_ACTIVITY } from '../../data/demoData';

export default function UploadActivityChart() {
  const { documents, conversations } = useWorkspace();
  const totalQueries = conversations.reduce(
    (sum, conv) => sum + conv.messages.filter((m) => m.role === 'user').length,
    0
  );

  const activity = DEMO_UPLOAD_ACTIVITY.map((item, idx) =>
    idx === DEMO_UPLOAD_ACTIVITY.length - 1
      ? { ...item, uploads: documents.length, queries: totalQueries }
      : item
  );

  const maxUploads = Math.max(...activity.map((d) => d.uploads), 1);
  const maxQueries = Math.max(...activity.map((d) => d.queries), 1);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Document Upload Activity
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
            7-day upload &amp; query volume
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            Uploads
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            Questions
          </span>
        </div>
      </div>

      <div className="mt-6 grid h-40 grid-cols-7 items-end gap-3 pt-2">
        {activity.map((item) => {
          const uploadHeight = item.uploads === 0 ? 4 : Math.round((item.uploads / maxUploads) * 100);
          const queryHeight = item.queries === 0 ? 4 : Math.round((item.queries / maxQueries) * 100);
          return (
            <div key={item.day} className="flex h-full flex-col items-center justify-end gap-2">
              <div className="flex w-full flex-1 items-end justify-center gap-1.5">
                <div
                  title={`${item.uploads} uploads on ${item.day}`}
                  style={{ height: `${uploadHeight}%` }}
                  className={`w-3 rounded-t-md transition-all ${
                    item.uploads === 0
                      ? 'bg-slate-200 dark:bg-zinc-800'
                      : 'bg-indigo-600 dark:bg-indigo-500'
                  }`}
                />
                <div
                  title={`${item.queries} questions on ${item.day}`}
                  style={{ height: `${queryHeight}%` }}
                  className={`w-3 rounded-t-md transition-all ${
                    item.queries === 0
                      ? 'bg-slate-200 dark:bg-zinc-800'
                      : 'bg-violet-400/80 dark:bg-violet-500/75'
                  }`}
                />
              </div>
              <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                {item.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
