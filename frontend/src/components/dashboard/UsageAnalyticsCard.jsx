import { useWorkspace } from '../../context/WorkspaceContext';

function formatBytes(bytes) {
  if (!bytes) return '0 MB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UsageAnalyticsCard() {
  const { documents } = useWorkspace();

  const pdfDocs = documents.filter((d) => d.fileType === 'PDF');
  const docxDocs = documents.filter((d) => d.fileType === 'DOCX');
  const totalCount = documents.length;

  const pdfBytes = pdfDocs.reduce((sum, d) => sum + (d.fileSizeBytes || 0), 0);
  const docxBytes = docxDocs.reduce((sum, d) => sum + (d.fileSizeBytes || 0), 0);
  const totalBytes = pdfBytes + docxBytes;
  const avgPages =
    totalCount === 0
      ? '0'
      : (documents.reduce((sum, d) => sum + (d.pages || 0), 0) / totalCount).toFixed(1);

  const breakdown = [
    {
      label: 'PDF Documents',
      value: totalCount === 0 ? 0 : Math.round((pdfDocs.length / totalCount) * 100),
      detail: `${pdfDocs.length} ${pdfDocs.length === 1 ? 'file' : 'files'} · ${formatBytes(pdfBytes)}`,
      color: 'bg-indigo-600',
    },
    {
      label: 'DOCX Documents',
      value: totalCount === 0 ? 0 : Math.round((docxDocs.length / totalCount) * 100),
      detail: `${docxDocs.length} ${docxDocs.length === 1 ? 'file' : 'files'} · ${formatBytes(docxBytes)}`,
      color: 'bg-violet-600',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Usage Analytics
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
            Storage &amp; document type distribution
          </p>
        </div>
        <span className="text-xs font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
          {formatBytes(totalBytes)} / 5 GB
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {breakdown.map((item) => (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-zinc-200">{item.label}</span>
              <span className="text-slate-500 tabular-nums dark:text-zinc-400">
                {item.detail} ({item.value}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
              <div
                style={{ width: `${item.value}%` }}
                className={`h-full rounded-full transition-all ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950/60">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">Avg. Pages</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums dark:text-zinc-100">
            {avgPages}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">Documents</p>
          <p className="mt-0.5 text-sm font-semibold text-emerald-600 tabular-nums dark:text-emerald-400">
            {totalCount}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400">Collections</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums dark:text-zinc-100">
            4
          </p>
        </div>
      </div>
    </div>
  );
}
