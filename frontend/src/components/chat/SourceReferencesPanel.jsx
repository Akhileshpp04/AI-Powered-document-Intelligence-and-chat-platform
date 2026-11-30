import { BookOpen, FileText } from 'lucide-react';
import Badge from '../common/Badge';

export default function SourceReferencesPanel({ sources, selectedDocument }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-slate-200 px-4 py-3.5 dark:border-zinc-800">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-200">
              Source References
            </h3>
          </div>
          <Badge variant="neutral">{sources.length} cited</Badge>
        </div>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
          Retrieved passages &amp; page citations
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
        {sources.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center dark:border-zinc-800">
            <FileText className="mx-auto h-6 w-6 text-slate-300 dark:text-zinc-600" />
            <p className="mt-2 text-xs font-medium text-slate-600 dark:text-zinc-300">
              No citations yet
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
              {selectedDocument
                ? `Ask a question about ${selectedDocument.fileName} to view matching page excerpts here.`
                : 'Upload a document and ask a question to view referenced pages and passages.'}
            </p>
          </div>
        ) : (
          sources.map((source) => (
            <div
              key={source.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span className="truncate text-xs font-semibold text-slate-800 dark:text-zinc-100">
                    {source.documentName}
                  </span>
                </div>
                <Badge variant="indigo">p. {source.pageNumber}</Badge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                &ldquo;{source.excerpt}&rdquo;
              </p>
              <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400 dark:text-zinc-500">
                <span>Page {source.pageNumber}</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  Match {source.relevance}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
