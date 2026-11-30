import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, FileUp, Loader2 } from 'lucide-react';
import { uploadDocumentFile } from '../../services/api';

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];

export default function UploadDropzone({ onDocumentAdded }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState(null);

  const handleSelectedFile = async (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const isValid = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

    if (!isValid) {
      setUploadState({
        fileName: file.name,
        progress: 0,
        error: 'Unsupported format. Please select a PDF or DOCX file.',
      });
      return;
    }

    setUploadState({ fileName: file.name, progress: 15, error: null });

    try {
      const uploadedDoc = await uploadDocumentFile(file, (percent) => {
        setUploadState({
          fileName: file.name,
          progress: Math.max(15, Math.min(95, percent)),
          error: null,
        });
      });

      setUploadState({ fileName: file.name, progress: 100, error: null, done: true });
      onDocumentAdded(uploadedDoc);
      window.setTimeout(() => setUploadState(null), 2200);
    } catch (err) {
      const detail =
        err?.response?.data?.detail ||
        'Could not reach the backend server. Ensure FastAPI is running on port 8000.';
      setUploadState({
        fileName: file.name,
        progress: 0,
        error: detail,
      });
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        handleSelectedFile(file);
      }}
      className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
        isDragging
          ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-500/10'
          : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-indigo-500/60'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => {
          handleSelectedFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
        <FileUp className="h-5 w-5" />
      </div>

      <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">
        Drag and drop your PDF or DOCX files here
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
        Supports <span className="font-medium">.pdf</span> and{' '}
        <span className="font-medium">.docx</span> up to 25 MB
      </p>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
        >
          Browse Files
        </button>
      </div>

      {uploadState && (
        <div className="mx-auto mt-4 max-w-md rounded-lg border border-slate-200 bg-slate-50 p-3 text-left dark:border-zinc-800 dark:bg-zinc-950">
          {uploadState.error ? (
            <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{uploadState.error}</span>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 truncate font-medium text-slate-800 dark:text-zinc-200">
                  {uploadState.done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-indigo-600" />
                  )}
                  <span className="truncate">{uploadState.fileName}</span>
                </span>
                <span className="tabular-nums text-slate-500 dark:text-zinc-400">
                  {uploadState.progress}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                <div
                  style={{ width: `${uploadState.progress}%` }}
                  className={`h-full rounded-full transition-all duration-200 ${
                    uploadState.done ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
