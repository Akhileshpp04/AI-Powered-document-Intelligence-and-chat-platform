import { MessageSquarePlus, MessageSquareText } from 'lucide-react';

export default function ConversationList({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-slate-200 p-3.5 dark:border-zinc-800">
        <button
          type="button"
          onClick={onNewConversation}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>New Conversation</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5">
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
          Recent Conversations
        </p>
        {conversations.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-zinc-800 dark:text-zinc-400">
            No conversations yet. Upload a PDF or ask a question to start.
          </div>
        ) : (
          <div className="space-y-1">
            {conversations.map((conv) => {
              const active = conv.id === activeConversationId;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => onSelectConversation(conv.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg p-2.5 text-left transition-colors ${
                    active
                      ? 'bg-indigo-50 text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70'
                  }`}
                >
                  <MessageSquareText
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      active
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : 'text-slate-400 dark:text-zinc-500'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{conv.title}</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-zinc-400">
                      {conv.documentName || 'All Workspace Documents'}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400 dark:text-zinc-500">
                      {conv.updatedAt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
