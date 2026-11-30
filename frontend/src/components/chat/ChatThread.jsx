import { useEffect, useRef } from 'react';
import { FileText, Loader2, Send, Sparkles, User } from 'lucide-react';
import { SUGGESTED_QUESTIONS } from '../../data/demoData';

export default function ChatThread({
  conversation,
  documents,
  selectedDocumentId,
  onSelectDocument,
  inputValue,
  onInputChange,
  onSendMessage,
  isStreaming,
}) {
  const messagesEndRef = useRef(null);
  const selectedDoc = documents.find((d) => d.id === selectedDocumentId) || documents[0];
  const messages = conversation?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isStreaming]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!inputValue.trim() || isStreaming) return;
    onSendMessage(inputValue.trim());
  };

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      {/* Selected Document Indicator Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <FileText className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-400 dark:text-zinc-500">
              Selected Document Context
            </p>
            <select
              aria-label="Select document context"
              value={selectedDoc?.id || ''}
              onChange={(e) => onSelectDocument(e.target.value)}
              className="max-w-[260px] truncate bg-transparent text-xs font-semibold text-slate-800 focus:outline-none sm:max-w-xs dark:text-zinc-100"
            >
              {documents.length === 0 ? (
                <option value="" className="dark:bg-zinc-900">
                  No document uploaded yet
                </option>
              ) : (
                documents.map((doc) => (
                  <option key={doc.id} value={doc.id} className="dark:bg-zinc-900">
                    {doc.fileName}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
        {selectedDoc && (
          <span className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-zinc-400">
            {selectedDoc.pages} {selectedDoc.pages === 1 ? 'page' : 'pages'}
          </span>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
        {messages.length === 0 ? (
          <div className="mx-auto flex max-w-lg flex-col items-center py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
              Hello! I&apos;m DocuMind AI.
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-zinc-400">
              Upload a document and ask me anything about its content.
            </p>

            <div className="mt-6 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => onSendMessage(question)}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <div
                key={message.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    <Sparkles className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-[13px] leading-relaxed">
                    {message.content}
                  </div>
                  <div
                    className={`mt-2 flex items-center justify-between gap-3 text-[10px] ${
                      isUser ? 'text-indigo-100' : 'text-slate-400 dark:text-zinc-500'
                    }`}
                  >
                    <span>{message.timestamp}</span>
                  </div>
                </div>

                {isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {isStreaming && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-600" />
            <span>Analyzing document...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 p-3.5 dark:border-zinc-800"
      >
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:focus-within:bg-zinc-900">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder={
              selectedDoc
                ? `Ask about ${selectedDoc.fileName}...`
                : 'Upload a document first, then ask a question...'
            }
            className="flex-1 bg-transparent px-2.5 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isStreaming}
            aria-label="Send message"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </form>
    </div>
  );
}
