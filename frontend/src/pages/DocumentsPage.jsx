import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, LayoutGrid, List, Search } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import UploadDropzone from '../components/documents/UploadDropzone';
import DocumentTable from '../components/documents/DocumentTable';
import DocumentGrid from '../components/documents/DocumentGrid';
import DocumentPreviewModal from '../components/documents/DocumentPreviewModal';

const FILE_TYPE_FILTERS = ['All', 'PDF', 'DOCX'];
const STATUS_FILTERS = ['All', 'Completed', 'Processing', 'Uploaded', 'Failed'];

export default function DocumentsPage() {
  const navigate = useNavigate();
  const {
    documents,
    addDemoDocument,
    deleteDemoDocument,
    setConversations,
    setActiveConversationId,
  } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  const [previewDoc, setPreviewDoc] = useState(null);

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesSearch =
        !query ||
        doc.fileName.toLowerCase().includes(query) ||
        doc.collectionName.toLowerCase().includes(query);
      const matchesType = typeFilter === 'All' || doc.fileType === typeFilter;
      const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [documents, searchQuery, typeFilter, statusFilter]);

  const handleAskInChat = (doc) => {
    const newId = `conv-${Date.now()}`;
    setConversations((prev) => [
      {
        id: newId,
        title: `Chat: ${doc.fileName}`,
        documentId: doc.id,
        documentName: doc.fileName,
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
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
            My Documents
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Upload, filter, preview, and organize PDF &amp; DOCX knowledge sources.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-zinc-400">
          Showing {filteredDocuments.length} of {documents.length} documents
        </span>
      </div>

      {/* Drag & Drop Upload Area */}
      <UploadDropzone onDocumentAdded={addDemoDocument} />

      {/* Search, Filters & View Toggle */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by file name or collection..."
            aria-label="Filter documents"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* File Type Filter */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
            {FILE_TYPE_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  typeFilter === type
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-zinc-800 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <select
            aria-label="Filter by processing status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            {STATUS_FILTERS.map((status) => (
              <option key={status} value={status}>
                Status: {status}
              </option>
            ))}
          </select>

          {/* Table / Grid View Toggle */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-label="Table view"
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-zinc-800 dark:text-indigo-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-zinc-400'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-zinc-800 dark:text-indigo-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-zinc-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Document List / Grid */}
      {filteredDocuments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <FileText className="mx-auto h-8 w-8 text-slate-300 dark:text-zinc-600" />
          <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-zinc-100">
            {documents.length === 0 ? 'No documents uploaded yet' : 'No matching documents'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
            {documents.length === 0
              ? 'Drag and drop your first PDF above, or click Browse Files to add it.'
              : 'Try clearing your search or status filter, or upload a new PDF/DOCX above.'}
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <DocumentTable
          documents={filteredDocuments}
          onPreview={setPreviewDoc}
          onDelete={deleteDemoDocument}
          onAskChat={handleAskInChat}
        />
      ) : (
        <DocumentGrid
          documents={filteredDocuments}
          onPreview={setPreviewDoc}
          onDelete={deleteDemoDocument}
          onAskChat={handleAskInChat}
        />
      )}

      {/* Preview Modal */}
      <DocumentPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
        onAskChat={handleAskInChat}
      />
    </div>
  );
}
