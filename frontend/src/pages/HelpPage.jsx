import { useNavigate } from 'react-router-dom';
import { BookOpen, Cpu, Database, FileText, Lock, MessageSquareText } from 'lucide-react';
import Badge from '../components/common/Badge';

const ROADMAP = [
  {
    phase: 'Module 1 (Current)',
    title: 'SaaS UI Shell & FastAPI Foundation',
    status: 'Active',
    variant: 'success',
    icon: FileText,
    details:
      'Responsive dashboard, document management demo UI, AI chat UI with citations panel, light/dark themes, and FastAPI GET / + GET /health endpoints.',
  },
  {
    phase: 'Module 2',
    title: 'PostgreSQL & JWT Authentication',
    status: 'Planned',
    variant: 'indigo',
    icon: Lock,
    details:
      'SQLAlchemy ORM models for Users, Collections, Documents, DocumentChunks, Conversations, and Messages with JWT access tokens.',
  },
  {
    phase: 'Module 3',
    title: 'Document Ingestion & ChromaDB',
    status: 'Planned',
    variant: 'violet',
    icon: Database,
    details:
      'PDF/DOCX text extraction, semantic chunking, Sentence-Transformer embeddings, and tenant-isolated ChromaDB collections.',
  },
  {
    phase: 'Module 4',
    title: 'Grounded RAG & Streaming LLM',
    status: 'Planned',
    variant: 'neutral',
    icon: Cpu,
    details:
      'Top-k context retrieval, prompt grounding, real-time SSE token streaming, and verifiable page-level source citations.',
  },
];

export default function HelpPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
          Help &amp; Support
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
          Architecture guide, module roadmap, and quick navigation for DocuMind AI.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ROADMAP.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.phase}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                      {item.phase}
                    </p>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <Badge variant={item.variant}>{item.status}</Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                {item.details}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Ready to explore the workspace?
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Jump directly to Document Management or inspect the sample AI Chat citations.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/documents')}
            className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            My Documents
          </button>
          <button
            type="button"
            onClick={() => navigate('/chat')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700"
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            AI Chat
          </button>
        </div>
      </div>
    </div>
  );
}
