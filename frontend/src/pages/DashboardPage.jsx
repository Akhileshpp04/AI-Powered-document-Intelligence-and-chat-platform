import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  FileText,
  FolderOpen,
  HardDrive,
  MessageSquarePlus,
  MessageSquareText,
  Upload,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import StatCard from '../components/common/StatCard';
import StatusPill from '../components/common/StatusPill';
import Badge from '../components/common/Badge';
import UploadActivityChart from '../components/dashboard/UploadActivityChart';
import UsageAnalyticsCard from '../components/dashboard/UsageAnalyticsCard';

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    activeWorkspace,
    documents,
    conversations,
    activities,
    setActiveConversationId,
    setConversations,
  } = useWorkspace();

  const totalQuestions = conversations.reduce(
    (count, conv) => count + conv.messages.filter((m) => m.role === 'user').length,
    0
  );

  const totalBytes = documents.reduce((sum, doc) => sum + (doc.fileSizeBytes || 0), 0);
  const storageDisplay =
    totalBytes === 0
      ? '0 MB'
      : totalBytes < 1024 * 1024
        ? `${(totalBytes / 1024).toFixed(1)} KB`
        : `${(totalBytes / (1024 * 1024)).toFixed(1)} MB`;
  const storagePercent = `${((totalBytes / (5 * 1024 * 1024 * 1024)) * 100).toFixed(1)}%`;

  const recentQuestions = conversations
    .flatMap((conv) =>
      conv.messages
        .filter((m) => m.role === 'user')
        .map((m) => ({
          id: m.id,
          question: m.content,
          documentName: conv.documentName || 'Workspace',
          citations: 0,
          conversationId: conv.id,
        }))
    )
    .slice(0, 4);

  const handleStartNewChat = () => {
    const newId = `conv-${Date.now()}`;
    const defaultDoc = documents[0];
    setConversations((prev) => [
      {
        id: newId,
        title: 'New Document Conversation',
        documentId: defaultDoc?.id || '',
        documentName: defaultDoc?.fileName || 'No document selected',
        updatedAt: 'Just now',
        messages: [],
      },
      ...prev,
    ]);
    setActiveConversationId(newId);
    navigate('/chat');
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Quick Actions Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
              Welcome back to DocuMind AI
            </h1>
            <Badge variant="indigo">{activeWorkspace.name}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Your intelligent workspace for understanding documents.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/documents')}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Document
          </button>
          <button
            type="button"
            onClick={handleStartNewChat}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            Start New Chat
          </button>
          <button
            type="button"
            onClick={() => navigate('/documents')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <FolderOpen className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400" />
            View Documents
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <section aria-label="Workspace statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Documents"
          value={documents.length}
          subtitle="PDF & DOCX files"
          badgeText={`${documents.filter((d) => d.status === 'Completed').length} ready`}
          icon={FileText}
          accent="indigo"
        />
        <StatCard
          title="Total Questions"
          value={totalQuestions}
          subtitle="Asked across chats"
          badgeText="Cited"
          icon={MessageSquareText}
          accent="violet"
        />
        <StatCard
          title="Storage Used"
          value={storageDisplay}
          subtitle="Of 5 GB workspace quota"
          badgeText={storagePercent}
          icon={HardDrive}
          accent="emerald"
        />
        <StatCard
          title="Recent Activity"
          value={`${activities.length} ${activities.length === 1 ? 'event' : 'events'}`}
          subtitle="Workspace activity"
          badgeText="Active"
          icon={Activity}
          accent="amber"
        />
      </section>

      {/* Main Grid: Recent Documents + Recently Asked Questions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Documents (2 cols) */}
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-zinc-800">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Recent Documents
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                Latest uploaded files in {activeWorkspace.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/documents')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {documents.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <FileText className="mx-auto h-7 w-7 text-slate-300 dark:text-zinc-600" />
              <p className="mt-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                No documents uploaded yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Start by uploading your first PDF document.
              </p>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload First PDF
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-zinc-800/80">
              {documents.slice(0, 4).map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col gap-2 px-5 py-3.5 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-zinc-800/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-zinc-100">
                        {doc.fileName}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-zinc-400">
                        {doc.fileType} · {doc.fileSize} · {doc.pages} pages · {doc.uploadDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 self-end sm:self-center">
                    <StatusPill status={doc.status} />
                    <button
                      type="button"
                      onClick={() => navigate('/documents')}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      Manage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recently Asked Questions (1 col) */}
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-zinc-800">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Recently Asked Questions
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                Jump back into AI chat threads
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/chat')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              Open Chat
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {recentQuestions.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <MessageSquareText className="mx-auto h-7 w-7 text-slate-300 dark:text-zinc-600" />
              <p className="mt-2.5 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                No questions asked yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Upload your first PDF and start a chat thread.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-zinc-800/80">
              {recentQuestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveConversationId(item.conversationId);
                    navigate('/chat');
                  }}
                  className="block w-full px-5 py-3.5 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-zinc-800/40"
                >
                  <p className="line-clamp-2 text-xs font-medium text-slate-800 dark:text-zinc-200">
                    &ldquo;{item.question}&rdquo;
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-zinc-400">
                    <span className="truncate">{item.documentName}</span>
                    <span className="shrink-0 text-indigo-600 dark:text-indigo-400">
                      {item.citations} citations
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Analytics Row: Upload Activity + Usage Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UploadActivityChart />
        <UsageAnalyticsCard />
      </div>
    </div>
  );
}
