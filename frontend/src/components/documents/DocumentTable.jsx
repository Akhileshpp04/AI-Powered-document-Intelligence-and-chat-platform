import { Eye, FileText, MessageSquareText, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';
import StatusPill from '../common/StatusPill';

export default function DocumentTable({ documents, onPreview, onDelete, onAskChat }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
              <th className="px-5 py-3">Document</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Size</th>
              <th className="px-4 py-3">Pages</th>
              <th className="px-4 py-3">Uploaded</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80">
            {documents.map((doc) => (
              <tr
                key={doc.id}
                className="transition-colors hover:bg-slate-50/80 dark:hover:bg-zinc-800/40"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onPreview(doc)}
                        className="block max-w-[260px] truncate text-left text-xs font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                      >
                        {doc.fileName}
                      </button>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                        {doc.collectionName}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={doc.fileType === 'PDF' ? 'indigo' : 'violet'}>
                    {doc.fileType}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums dark:text-zinc-300">
                  {doc.fileSize}
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums dark:text-zinc-300">
                  {doc.pages} pages
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-500 dark:text-zinc-400">
                  {doc.uploadDate}
                </td>
                <td className="px-4 py-3.5">
                  <StatusPill status={doc.status} />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onPreview(doc)}
                      title="Preview document"
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskChat(doc)}
                      title="Open in AI Chat"
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
                    >
                      <MessageSquareText className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(doc.id)}
                      title="Remove demo document"
                      className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
