import { FileText, MessageSquareText } from 'lucide-react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import StatusPill from '../common/StatusPill';

export default function DocumentPreviewModal({ document, onClose, onAskChat }) {
  if (!document) return null;

  return (
    <Modal
      isOpen={Boolean(document)}
      onClose={onClose}
      title={document.fileName}
      subtitle={`${document.collectionName} · Document Preview`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={document.fileType === 'PDF' ? 'indigo' : 'violet'}>
            {document.fileType}
          </Badge>
          <StatusPill status={document.status} />
          <span className="text-xs text-slate-500 tabular-nums dark:text-zinc-400">
            {document.fileSize} · {document.pages} pages · Uploaded {document.uploadDate}
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
            Document Summary
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
            {document.summary}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-zinc-200">
            <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Extracted Content Preview</span>
          </div>
          <p className="mt-2 font-mono text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
            {document.previewExcerpt}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4 dark:border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onAskChat(document);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700"
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            Discuss in AI Chat
          </button>
        </div>
      </div>
    </Modal>
  );
}
