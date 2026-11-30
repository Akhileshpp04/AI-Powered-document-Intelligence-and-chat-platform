import { Eye, FileText, MessageSquareText, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';
import StatusPill from '../common/StatusPill';

export default function DocumentGrid({ documents, onPreview, onDelete, onAskChat }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {documents.map((doc) => (
        <div
          key={doc.id}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <FileText className="h-5 w-5" />
              </div>
              <StatusPill status={doc.status} />
            </div>

            <button
              type="button"
              onClick={() => onPreview(doc)}
              className="mt-4 block w-full truncate text-left text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
            >
              {doc.fileName}
            </button>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{doc.collectionName}</p>
            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
              {doc.summary}
            </p>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3 dark:border-zinc-800">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <Badge variant={doc.fileType === 'PDF' ? 'indigo' : 'violet'}>
                  {doc.fileType}
                </Badge>
                <span className="tabular-nums">{doc.fileSize}</span>
                <span>·</span>
                <span className="tabular-nums">{doc.pages} pages</span>
              </div>
              <span>{doc.uploadDate}</span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onPreview(doc)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
              <button
                type="button"
                onClick={() => onAskChat(doc)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700"
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Ask AI
              </button>
              <button
                type="button"
                onClick={() => onDelete(doc.id)}
                title="Delete demo document"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-red-500/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
