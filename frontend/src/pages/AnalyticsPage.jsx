import { BookOpenCheck, FileText, Layers, Zap } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import StatCard from '../components/common/StatCard';
import UploadActivityChart from '../components/dashboard/UploadActivityChart';
import UsageAnalyticsCard from '../components/dashboard/UsageAnalyticsCard';

export default function AnalyticsPage() {
  const { documents } = useWorkspace();
  const totalPages = documents.reduce((sum, doc) => sum + (doc.pages || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
          Workspace ingestion throughput, storage footprint, and query telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Indexed Pages"
          value={totalPages}
          subtitle="Across uploaded library"
          badgeText="PDF & DOCX"
          icon={Layers}
          accent="indigo"
        />
        <StatCard
          title="Ready Documents"
          value={documents.filter((d) => d.status === 'Completed').length}
          subtitle={`Out of ${documents.length} files`}
          badgeText="Indexed"
          icon={FileText}
          accent="emerald"
        />
        <StatCard
          title="Retrieval Mode"
          value="Active"
          subtitle="Keyword & TF-IDF scoring"
          badgeText="FastAPI"
          icon={Zap}
          accent="violet"
        />
        <StatCard
          title="Page Citations"
          value="Enabled"
          subtitle="Extracted page passages"
          badgeText="Grounded"
          icon={BookOpenCheck}
          accent="amber"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UploadActivityChart />
        <UsageAnalyticsCard />
      </div>
    </div>
  );
}
