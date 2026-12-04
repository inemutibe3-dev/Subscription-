import { useEffect, useRef, useState } from 'react';
import { type Address } from 'viem';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, X } from 'lucide-react';
import { type Artist, type SubscriptionTier } from '../data/artists.ts';
import { SEPOLIA_USDC_ADDRESS, SUBSCRIPTION_FUNCTION_NAME } from '../config/contract.ts';
import { type PaymentAsset, useArtistSubscription } from '../hooks/useArtistSubscription.ts';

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
  const [paymentAsset, setPaymentAsset] = useState<PaymentAsset>('USDC');
  const notifiedHashRef = useRef<string | null>(null);

  useEffect(() => {
    if (artist) {
      setSelectedTierId(initialTierId ?? artist.tiers[0]?.id ?? 1);
      notifiedHashRef.current = null;
    }
  }, [artist, initialTierId]);

  const activeTier: SubscriptionTier | undefined = artist
    ? artist.tiers.find((t) => t.id === selectedTierId) ?? artist.tiers[0]
    : undefined;

  const {
    address,
    isConnected,
    isWrongChain,
    formattedEthBalance,
    formattedUsdcBalance,
    isUsdcBalanceLoading,
    formattedUsdcAllowance,
    isAllowanceLoading,
    needsUsdcApproval,
    contractAddress,
    configured,
    onChainSubscribed,
    approveUsdc,
    isApproveSigning,
    isApproveConfirming,
    isApproveConfirmed,
    approveTxHash,
    approveErrorMessage,
    resetApprove,
    subscribe,
    switchToSepolia,
    isSwitchingChain,
    isSigning,
    isConfirming,
    isConfirmed,
    txHash,
    errorMessage,
    resetWrite,
  } = useArtistSubscription(
    artist?.contractArtistId ?? 0,
    activeTier?.priceUsdc ?? '0',
    customContractAddress
  );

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

  const isApproveBusy = isApproveSigning || isApproveConfirming;
  const isSubscribeBusy = isSigning || isConfirming;
  const isAnyTransactionBusy = isApproveBusy || isSubscribeBusy || isSwitchingChain;

  const handleTierChange = (tierId: number) => {
    if (isAnyTransactionBusy) return;
    setSelectedTierId(tierId);
    if (txHash || errorMessage) resetWrite();
    if (approveTxHash || approveErrorMessage) resetApprove();
  };

  const handleAssetChange = (asset: PaymentAsset) => {
    if (isAnyTransactionBusy) return;
    setPaymentAsset(asset);
    if (txHash || errorMessage) resetWrite();
    if (approveTxHash || approveErrorMessage) resetApprove();
  };

  const showApproveStep = paymentAsset === 'USDC' && needsUsdcApproval;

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

        {/* Settlement Asset Segmented Switch */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-zinc-400">SETTLEMENT TOKEN</span>
          <div
            role="group"
            aria-label="Select settlement token"
            className="flex items-center gap-1 rounded-md border border-white/10 bg-[#09090D] p-1"
          >
            {(['USDC', 'ETH'] as PaymentAsset[]).map((asset) => {
              const active = paymentAsset === asset;
              return (
                <button
                  key={asset}
                  type="button"
                  disabled={isAnyTransactionBusy}
                  onClick={() => handleAssetChange(asset)}
                  className={`min-h-[32px] rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-60 ${
                    active
                      ? 'bg-[#FF6B57] text-[#09090D] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Sepolia {asset}
                </button>
              );
            })}
          </div>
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
                      {paymentAsset === 'USDC'
                        ? `${tier.priceUsdc} USDC / ${tier.cadence}`
                        : `${tier.priceEth} ETH / ${tier.cadence}`}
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

        {/* Transaction Summary */}
        <div className="mt-6 rounded-lg border border-white/10 bg-[#09090D] p-4 text-sm">
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Network</span>
            <span className="font-mono text-xs text-zinc-200">Ethereum Sepolia (11155111)</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Contract Call</span>
            <span className="font-mono text-xs text-zinc-200">
              {SUBSCRIPTION_FUNCTION_NAME}({artist.contractArtistId}, {activeTier.id})
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-zinc-400">Target Contract</span>
            <span className="font-mono text-xs text-zinc-200">
              {configured
                ? `${contractAddress.slice(0, 8)}...${contractAddress.slice(-6)}`
                : 'Not configured (0x000...000)'}
            </span>
          </div>
          {paymentAsset === 'USDC' && (
            <div className="flex items-center justify-between py-1">
              <span className="text-zinc-400">USDC Token</span>
              <span className="font-mono text-xs text-zinc-200">
                {SEPOLIA_USDC_ADDRESS.slice(0, 8)}...{SEPOLIA_USDC_ADDRESS.slice(-6)}
              </span>
            </div>
          )}
          {isConnected && address && (
            <>
              <div className="flex items-center justify-between py-1">
                <span className="text-zinc-400">
                  {paymentAsset === 'USDC' ? 'USDC Balance' : 'ETH Balance'}
                </span>
                <span className="font-mono text-xs tabular-nums text-white">
                  {paymentAsset === 'USDC'
                    ? isUsdcBalanceLoading
                      ? 'Loading...'
                      : `${formattedUsdcBalance} USDC`
                    : `${formattedEthBalance} ETH`}
                </span>
              </div>
              {paymentAsset === 'USDC' && configured && !isWrongChain && (
                <div className="flex items-center justify-between py-1">
                  <span className="text-zinc-400">Current Allowance</span>
                  <span className="font-mono text-xs tabular-nums text-white">
                    {isAllowanceLoading ? 'Checking...' : `${formattedUsdcAllowance} USDC`}
                  </span>
                </div>
              )}
            </>
          )}
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 font-medium">
            <span className="text-white">Subscription Amount</span>
            <span className="font-mono tabular-nums text-[#B7F000]">
              {paymentAsset === 'USDC' ? `${activeTier.priceUsdc} USDC` : `${activeTier.priceEth} ETH`}
            </span>
          </div>
        </div>

        {/* Contract Configuration Notice when placeholder is active */}
        {!configured && (
          <div className="mt-5 rounded-lg border border-[#B7F000]/30 bg-[#B7F000]/10 p-4 text-sm text-zinc-200">
            <p className="font-medium text-[#B7F000]">
              Contract address space is ready for your deployment
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              Paste your deployed Sepolia address and ABI into{' '}
              <code className="font-mono text-white">src/config/contract.ts</code> (or bind a test
              address in Contract Setup) to send live transactions.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToContractGuide();
              }}
              className="mt-3 text-xs font-semibold text-[#FF6B57] hover:underline"
            >
              View step-by-step ABI &amp; contract guide
            </button>
          </div>
        )}

        {/* Active On-Chain Status */}
        {onChainSubscribed && !isConfirmed && (
          <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#B7F000]/35 bg-[#B7F000]/10 p-3.5 text-sm text-[#B7F000]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Your wallet already holds an active on-chain subscription for {artist.name}.</span>
          </div>
        )}

        {/* USDC Approval Status Feedback */}
        {paymentAsset === 'USDC' && (isApproveSigning || isApproveConfirming || isApproveConfirmed) && (
          <div
            className={`mt-5 rounded-lg border p-4 text-sm ${
              isApproveConfirmed && !needsUsdcApproval
                ? 'border-[#B7F000]/40 bg-[#B7F000]/10 text-[#B7F000]'
                : 'border-[#FF6B57]/40 bg-[#FF6B57]/10 text-zinc-100'
            }`}
          >
            <div className="flex items-center gap-2.5 font-medium">
              {isApproveConfirmed && !needsUsdcApproval ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B7F000]" />
              ) : (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#FF6B57]" />
              )}
              <span>
                {isApproveSigning
                  ? `Confirm ${activeTier.priceUsdc} USDC approval in your wallet...`
                  : isApproveConfirming
                    ? 'Confirming USDC approval on Sepolia...'
                    : `Approved ${activeTier.priceUsdc} USDC. Ready to subscribe.`}
              </span>
            </div>
            {approveTxHash && (
              <a
                href={`https://sepolia.etherscan.io/tx/${approveTxHash}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-200 underline underline-offset-4"
              >
                <span>
                  Approval Tx: {approveTxHash.slice(0, 12)}...{approveTxHash.slice(-8)}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}

        {/* Subscription Transaction Status Feedback */}
        {(isSigning || isConfirming || isConfirmed) && (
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
                  ? 'Confirm subscription transaction in your wallet...'
                  : isConfirming
                    ? 'Confirming subscription on Sepolia...'
                    : `Subscribed to ${artist.name} (${activeTier.name})`}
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

        {(approveErrorMessage || errorMessage) && (
          <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{approveErrorMessage || errorMessage}</span>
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
          ) : !configured ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToContractGuide();
              }}
              className="min-h-[44px] rounded-md bg-[#B7F000] px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-[#c8ff1a] transition-colors whitespace-nowrap shrink-0"
            >
              Configure Contract Address
            </button>
          ) : showApproveStep ? (
            <button
              type="button"
              disabled={isApproveBusy || isAllowanceLoading}
              onClick={approveUsdc}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#B7F000] px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-[#c8ff1a] disabled:cursor-not-allowed disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {(isApproveBusy || isAllowanceLoading) && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              <span>
                {isAllowanceLoading
                  ? 'Checking Allowance...'
                  : isApproveSigning
                    ? 'Awaiting Approval...'
                    : isApproveConfirming
                      ? 'Confirming Approval...'
                      : `Approve ${activeTier.priceUsdc} USDC`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              disabled={isSubscribeBusy}
              onClick={() => subscribe(activeTier.id, activeTier.priceEth, paymentAsset)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#FF6B57] px-5 py-2 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] disabled:cursor-not-allowed disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {isSubscribeBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {isSigning
                  ? 'Awaiting Signature...'
                  : isConfirming
                    ? 'Confirming...'
                    : 'Subscribe'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
