import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FolderKanban, Plus } from 'lucide-react';
import { DEMO_COLLECTIONS } from '../data/demoData';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';

export default function CollectionsPage() {
  const navigate = useNavigate();
  const [collections, setCollections] = useState(DEMO_COLLECTIONS);
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCollections((prev) => [
      {
        id: `col-${Date.now()}`,
        name: name.trim(),
        description: description.trim() || 'Custom demo document collection.',
        documentCount: 0,
        totalPages: 0,
        updatedAt: 'Just now',
        color: 'indigo',
      },
      ...prev,
    ]);
    setName('');
    setDescription('');
    setCreateOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
            Collections
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Organize documents into scoped knowledge bases for targeted AI retrieval.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 self-start rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <Plus className="h-3.5 w-3.5" />
          New Collection
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <FolderKanban className="h-5 w-5" />
                </div>
                <Badge variant="neutral">{collection.documentCount} files</Badge>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                {collection.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                {collection.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs dark:border-zinc-800">
              <span className="text-slate-500 tabular-nums dark:text-zinc-400">
                {collection.totalPages} pages · Updated {collection.updatedAt}
              </span>
              <button
                type="button"
                onClick={() => navigate('/documents')}
                className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
              >
                Browse files
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Collection"
        subtitle="Organize related documents into a dedicated knowledge base."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300">
              Collection Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Product Specifications"
              className="mt-1.5 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What documents belong in this collection?"
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700"
            >
              Create Collection
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
