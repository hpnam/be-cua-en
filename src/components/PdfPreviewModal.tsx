import { Download, X } from 'lucide-react';
import { useEffect } from 'react';

interface PdfPreviewModalProps {
  open: boolean;
  title: string;
  pdfPath: string;
  downloadName: string;
  onClose: () => void;
}

export function PdfPreviewModal({
  open,
  title,
  pdfPath,
  downloadName,
  onClose,
}: PdfPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        data-tv-modal="true"
        className="w-full max-w-5xl h-[86vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 id="pdf-modal-title" className="font-display text-lg font-bold text-slate-900 truncate">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfPath}
              download={downloadName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              <Download className="w-4 h-4" />
              Tải PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-slate-100">
          <iframe src={pdfPath} title={title} className="w-full h-full border-0" />
        </div>
      </div>
    </div>
  );
}
