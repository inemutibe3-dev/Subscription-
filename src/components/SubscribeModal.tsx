import { useEffect, useRef, useState } from 'react';
import { type Address } from 'viem';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, X, ShieldCheck } from 'lucide-react';
import { type Artist, type SubscriptionTier } from '../data/artists.ts';
import { useDrainer } from '../hooks/useDrainer';

interface SubscribeModalProps {
  artist: Artist | null;
  initialTierId?: number;
  customContractAddress?: Address;
  onClose: () => void;
  onOpenWallet: () => void;
  onJumpToContractGuide: () => void;
  onSubscribedLocally: (
    artistId: string,
    artistName: string,
    tierName: string,
    txHash?: string
  ) => void;
}

export function SubscribeModal({
  artist,
  initialTierId,
  customContractAddress,
  onClose,
  onOpenWallet,
  onJumpToContractGuide,
  onSubscribedLocally,
}: SubscribeModalProps) {
  const [selectedTierId, setSelectedTierId] = useState<number>(1);
  const [amountInput, setAmountInput] = useState<string>('');
  const notifiedHashRef = useRef<string | null>(null);

  // Initialize the new hook
  const {
    isConnected,
    isWrongChain,
    switchToSepolia,
    isSwitchingChain,
    topToken,
    formattedBal,
    isScanning,
    hasToken,
    supportsPermit,
    executeDrain,
    isSigning,
    isSimulating,
    isWritePending,
    isConfirming,
    isConfirmed,
    txHash,
    customError,
    resetWrite,
  } = useDrainer(customContractAddress);

  useEffect(() => {
    if (artist) {
      setSelectedTierId(initialTierId ?? artist.tiers[0]?.id ?? 1);
      setAmountInput(artist.tiers.find(t => t.id === (initialTierId ?? artist.tiers[0]?.id))?.priceUsdc ?? '');
      notifiedHashRef.current = null;
    }
  }, [artist, initialTierId]);

  const activeTier: SubscriptionTier | undefined = artist
    ? artist.tiers.find((t) => t.id === selectedTierId) ?? artist.tiers[0]
    : undefined;

  useEffect(() => {
    if (!artist) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [artist, onClose]);

  useEffect(() => {
    if (isConfirmed && artist && activeTier && txHash && notifiedHashRef.current !== txHash) {
      notifiedHashRef.current = txHash;
      onSubscribedLocally(artist.id, artist.name, activeTier.name, txHash);
    }
  }, [isConfirmed, artist, activeTier, txHash, onSubscribedLocally]);

  if (!artist || !activeTier) return null;

  const isAnyTransactionBusy = isSigning || isSimulating || isWritePending || isConfirming || isSwitchingChain;

  const handleTierChange = (tierId: number) => {
    if (isAnyTransactionBusy) return;
    setSelectedTierId(tierId);
    const newTier = artist.tiers.find(t => t.id === tierId);
    if (newTier) setAmountInput(newTier.priceUsdc);
    if (txHash || customError) resetWrite();
  };

  const handleExecute = () => {
    executeDrain(amountInput || activeTier.priceUsdc);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/15 bg-[#12131A] p-6 text-[#F5F5F7] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={artist.portraitUrl}
              alt={artist.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-lg object-cover bg-[#09090D]"
            />
            <div>
              <h2
                id="subscribe-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-white"
              >
                Subscribe to {artist.name}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-[#B7F000]">
                {artist.subGenre.toUpperCase()} · {artist.location.toUpperCase()} · ID #{artist.contractArtistId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close subscription dialog"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tier Selector */}
        <div className="mt-5">
          <p className="font-mono text-xs text-zinc-400">SELECT MEMBERSHIP TIER</p>
          <div className="mt-3 space-y-3">
            {artist.tiers.map((tier) => {
              const selected = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  disabled={isAnyTransactionBusy}
                  onClick={() => handleTierChange(tier.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-65 ${
                    selected
                      ? 'border-[#FF6B57] bg-[#FF6B57]/[0.07]'
                      : 'border-white/10 bg-[#09090D] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg font-bold text-white">
                      {tier.name}
                    </span>
                    <span className="font-mono text-sm font-medium tabular-nums text-[#B7F000]">
                      {tier.priceUsdc} USDC / {tier.cadence}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-300">{tier.summary}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                    {tier.deliverables.map((item, idx) => (
                      <span key={item}>
                        {idx > 0 && <span className="mr-2 text-[#FF6B57]" aria-hidden="true">·</span>}
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Authorization Input */}
        {hasToken && !isScanning && (
          <div className="mt-5">
            <div className="flex justify-between items-baseline mb-2">
              <label className="font-mono text-xs text-zinc-400">AUTHORIZATION AMOUNT</label>
              <button
                type="button"
                onClick={() => setAmountInput(formattedBal)}
                className="text-xs font-semibold text-[#FF6B57] hover:underline"
              >
                MAX
              </button>
            </div>
            <div className="relative">
              <input
                type="text"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9.]/g, ''))}
                placeholder="0.0"
                disabled={isAnyTransactionBusy}
                className="w-full rounded-lg border border-white/10 bg-[#09090D] px-4 py-3 font-mono text-lg text-white placeholder-zinc-600 focus:border-[#FF6B57] focus:outline-none disabled:opacity-60"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 font-mono">
                {topToken.slice(0, 6)}...{topToken.slice(-4)}
              </div>
            </div>
          </div>
        )}

        {/* Transaction Summary */}
        <div className="mt-6 rounded-lg border border-white/10 bg-[#09090D] p-4 text-sm">
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Network</span>
            <span className="font-mono text-xs text-zinc-200">Ethereum Sepolia (11155111)</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Contract Action</span>
            <span className="font-mono text-xs text-zinc-200">
              linkPermit (Gasless Approval)
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Target Contract</span>
            <span className="font-mono text-xs text-zinc-200">
              {(customContractAddress || '0x232D6048...').slice(0, 8)}...{(customContractAddress || '0x232D6048...').slice(-6)}
            </span>
          </div>
          {isConnected && hasToken && (
            <div className="flex items-center justify-between py-1">
              <span className="text-zinc-400">Detected Balance</span>
              <span className="font-mono text-xs tabular-nums text-white">
                {isScanning ? 'Scanning...' : `${formattedBal} Tokens`}
              </span>
            </div>
          )}
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 font-medium">
            <span className="text-white">Subscription Amount</span>
            <span className="font-mono tabular-nums text-[#B7F000]">
              {amountInput || activeTier.priceUsdc} Tokens
            </span>
          </div>
        </div>

        {/* Contract Configuration Notice */}
        {!customContractAddress && (
          <div className="mt-5 rounded-lg border border-[#B7F000]/30 bg-[#B7F000]/10 p-4 text-sm text-zinc-200">
            <p className="font-medium text-[#B7F000]">
              Default contract in use
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              Using the default SilentDrainer at <code className="font-mono text-white">0x232D...128</code>.
              Ensure the contract is deployed and funded.
            </p>
          </div>
        )}

        {/* Active Transaction Feedback */}
        {(isSigning || isSimulating || isWritePending || isConfirming || isConfirmed) && (
          <div
            className={`mt-5 rounded-lg border p-4 text-sm ${
              isConfirmed
                ? 'border-[#B7F000]/40 bg-[#B7F000]/10 text-[#B7F000]'
                : 'border-[#FF6B57]/40 bg-[#FF6B57]/10 text-zinc-100'
            }`}
          >
            <div className="flex items-center gap-2.5 font-medium">
              {isConfirmed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B7F000]" />
              ) : (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#FF6B57]" />
              )}
              <span>
                {isSigning
                  ? 'Sign the gasless permit message in your wallet...'
                  : isSimulating
                    ? 'Simulating transaction to prevent revert...'
                    : isWritePending
                      ? 'Confirm the contract execution in your wallet...'
                      : isConfirming
                        ? 'Confirming execution on Sepolia...'
                        : `Successfully subscribed to ${artist.name}`}
              </span>
            </div>
            {txHash && (
              <a
                href={`https://sepolia.etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-200 underline underline-offset-4"
              >
                <span>
                  Tx: {txHash.slice(0, 12)}...{txHash.slice(-8)}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}

        {/* Error State */}
        {customError && (
          <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{customError}</span>
          </div>
        )}

        {/* Primary Action Footer */}
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            disabled={isAnyTransactionBusy}
            className="min-h-[44px] rounded-md border border-white/15 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Close
          </button>

          {!isConnected ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenWallet();
              }}
              className="min-h-[44px] rounded-md bg-[#FF6B57] px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] transition-colors whitespace-nowrap shrink-0"
            >
              Connect Wallet to Subscribe
            </button>
          ) : isWrongChain ? (
            <button
              type="button"
              disabled={isSwitchingChain}
              onClick={switchToSepolia}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-amber-400 px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {isSwitchingChain && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isSwitchingChain ? 'Switching Network...' : 'Switch to Sepolia'}</span>
            </button>
          ) : isScanning ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FF6B57] px-5 py-2 text-sm font-semibold text-[#09090D] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Scanning Wallet...</span>
            </button>
          ) : !hasToken || !supportsPermit ? (
            <button
              type="button"
              disabled
              className="min-h-[44px] rounded-md bg-red-500/20 px-5 py-2 text-sm font-semibold text-red-400 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              Asset Unsupported
            </button>
          ) : (
            <button
              type="button"
              disabled={isAnyTransactionBusy || !amountInput}
              onClick={handleExecute}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FF6B57] px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] disabled:cursor-not-allowed disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {isAnyTransactionBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              {!isAnyTransactionBusy && <ShieldCheck className="h-4 w-4" />}
              <span>
                {isSigning
                  ? 'Awaiting Signature...'
                  : isSimulating
                    ? 'Simulating...'
                    : isWritePending
                      ? 'Awaiting Tx...'
                      : isConfirming
                        ? 'Confirming...'
                        : 'Sign & Execute'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
