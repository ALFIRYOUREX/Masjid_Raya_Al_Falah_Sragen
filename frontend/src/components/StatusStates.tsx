import { AlertTriangle, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ label = 'Memuat data...' }: { label?: string }) {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 flex flex-col items-center justify-center text-center text-[#5A635E]">
      <Loader2 className="w-7 h-7 animate-spin text-[#14533C] mb-3" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="max-w-7xl mx-auto px-5 sm:px-8 pt-6"
    >
      <div className="bg-[#FBF2F2] border border-[#E6C3C3] text-[#7D2424] rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Koneksi API sedang mengalami kendala</p>
            <p className="text-xs mt-0.5 text-[#7D2424]/85">{message}</p>
          </div>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#7D2424] text-white text-xs font-semibold hover:bg-[#661B1B] transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Coba Lagi
          </button>
        )}
      </div>
    </div>
  );
}
