import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';

export interface ToastNotice {
  id: number;
  title: string;
  description: string;
  txHash?: string;
}

interface SuccessToastProps {
  toast: ToastNotice | null;
  onDismiss: () => void;
}

export function SuccessToast({ toast, onDismiss }: SuccessToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-5 bottom-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-xl border border-[#B7F000]/50 bg-[#12131A] p-4 shadow-2xl transition-all"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B7F000]" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-bold tracking-tight text-white">
            {toast.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">{toast.description}</p>
          {toast.txHash && (
            <a
              href={`https://sepolia.etherscan.io/tx/${toast.txHash}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#FF6B57] hover:underline"
            >
              <span>
                View on Sepolia Etherscan ({toast.txHash.slice(0, 8)}...{toast.txHash.slice(-6)})
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
