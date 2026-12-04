import { useEffect } from 'react';
import { X } from 'lucide-react';
import { type Artist } from '../data/artists.ts';

interface LightboxModalProps {
  artist: Artist | null;
  onClose: () => void;
  onSubscribe: (artist: Artist) => void;
}

export function LightboxModal({
  artist,
  onClose,
  onSubscribe,
}: LightboxModalProps) {
  useEffect(() => {
    if (!artist) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [artist, onClose]);

  if (!artist) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close exhibition viewer"
        className="fixed top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#12131A] text-white shadow-lg hover:border-[#FF6B57] hover:text-[#FF6B57] transition-colors"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="grid w-full max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-[#12131A] lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#09090D] lg:col-span-7">
          <img
            src={artist.artworkUrl}
            alt={artist.artworkTitle}
            referrerPolicy="no-referrer"
            className="h-full max-h-[75vh] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-mono text-xs text-[#B7F000]">
              {artist.subGenre.toUpperCase()} · {artist.location.toUpperCase()} · {artist.sideLabel}
            </p>
            <h2
              id="lightbox-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white"
            >
              {artist.artworkTitle}
            </h2>
            <p className="mt-1 text-sm font-medium text-zinc-300">{artist.name}</p>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-zinc-400">
              <p>{artist.artworkMedium}</p>
              <p className="font-mono text-xs text-zinc-500">{artist.artworkDimensions}</p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300">{artist.statement}</p>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="font-mono text-xs text-zinc-500">LATEST DROP</p>
              <p className="mt-1 text-sm font-medium text-white">{artist.latestRelease}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-xs text-zinc-500">STARTING AT</p>
              <p className="font-mono text-base font-medium tabular-nums text-white">
                {artist.tiers[0].priceUsdc} USDC / {artist.tiers[0].priceEth} ETH
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSubscribe(artist);
              }}
              className="min-h-[44px] rounded-md bg-[#FF6B57] px-5 py-2.5 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] transition-colors whitespace-nowrap shrink-0"
            >
              Subscribe to {artist.name.split(' ')[0]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
