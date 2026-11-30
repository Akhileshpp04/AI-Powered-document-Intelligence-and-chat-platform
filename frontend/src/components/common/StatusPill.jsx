import { CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react';

const STATUS_MAP = {
  Completed: {
    classes:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20',
    icon: CheckCircle2,
  },
  Processing: {
    classes:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20',
    icon: Loader2,
    spin: true,
  },
  Uploaded: {
    classes:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20',
    icon: Clock,
  },
  Failed: {
    classes:
      'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20',
    icon: XCircle,
  },
};

export default function StatusPill({ status }) {
  const config = STATUS_MAP[status] || STATUS_MAP.Uploaded;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.classes}`}
    >
      <Icon className={`h-3.5 w-3.5 ${config.spin ? 'animate-spin' : ''}`} />
      <span>{status}</span>
    </span>
  );
}
