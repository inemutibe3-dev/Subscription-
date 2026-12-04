import { useEffect, useState } from 'react';
import {
  useAccount,
  useBalance,
  useConnect,
  useDisconnect,
  useSwitchChain,
} from 'wagmi';
import { formatEther } from 'viem';
import { Check, Copy, ExternalLink, Smartphone, Wallet, X } from 'lucide-react';
import { TARGET_CHAIN } from '../config/wagmi.ts';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MobileWalletOption {
  id: string;
  name: string;
  buildUrl: (currentUrl: string) => string;
}

const MOBILE_WALLETS: MobileWalletOption[] = [
  {
    id: 'metamask-mobile',
    name: 'MetaMask Mobile',
    buildUrl: (currentUrl) => {
      const stripped = currentUrl.replace(/^https?:\/\//, '');
      return `https://metamask.app.link/dapp/${stripped}`;
    },
  },
  {
    id: 'coinbase-mobile',
    name: 'Coinbase Wallet',
    buildUrl: (currentUrl) =>
      `https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(currentUrl)}`,
  },
  {
    id: 'trust-mobile',
    name: 'Trust Wallet',
    buildUrl: (currentUrl) =>
      `https://link.trustwallet.com/open_url?coin_id=60&url=${encodeURIComponent(currentUrl)}`,
  },
  {
    id: 'phantom-mobile',
    name: 'Phantom Mobile',
    buildUrl: (currentUrl) =>
      `https://phantom.app/ul/browse/${encodeURIComponent(currentUrl)}`,
  },
];

export function WalletModal({ isOpen, onClose }: WalletModalProps) {
  const { address, isConnected, chainId, connector: activeConnector } = useAccount();
  const { connectors, connect, isPending: isConnecting, error: connectError } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const [copied, setCopied] = useState(false);
  const [copiedDappUrl, setCopiedDappUrl] = useState(false);

  const isWrongChain = isConnected && chainId !== TARGET_CHAIN.id;

  const { data: balanceData } = useBalance({
    address,
    chainId: TARGET_CHAIN.id,
    query: { enabled: Boolean(address) },
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasBrowserProvider =
    typeof window !== 'undefined' &&
    Boolean((window as unknown as { ethereum?: unknown }).ethereum);

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://localhost:3000';

  const uniqueConnectors = connectors.filter(
    (c, idx, arr) => arr.findIndex((item) => item.name === c.name) === idx
  );

  const handleCopy = () => {
    if (!address) return;
    navigator.clipboard?.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyDappUrl = () => {
    navigator.clipboard?.writeText(currentUrl);
    setCopiedDappUrl(true);
    setTimeout(() => setCopiedDappUrl(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-white/15 bg-[#12131A] p-6 text-[#F5F5F7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2
              id="wallet-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {isConnected ? 'Connected Wallet' : 'Connect Sepolia Wallet'}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#B7F000]">
              ETHEREUM SEPOLIA TESTNET · 11155111
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wallet dialog"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isConnected && address ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-lg border border-white/10 bg-[#09090D] p-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{activeConnector?.name ?? 'Browser Wallet'}</span>
                <span className="font-mono text-[#B7F000]">
                  {isWrongChain ? 'Wrong Network' : 'Sepolia Testnet'}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-medium text-white break-all">
                  {address}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy wallet address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#12131A] text-zinc-300 hover:border-white/25 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#B7F000]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-zinc-400">Sepolia Balance</span>
                <span className="font-mono text-base font-medium tabular-nums text-white">
                  {balanceData?.value
                    ? Number(formatEther(balanceData.value)).toFixed(4)
                    : '0.0000'}{' '}
                  ETH
                </span>
              </div>
            </div>

            {isWrongChain && (
              <div className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-200">
                <p className="font-medium text-amber-100">
                  Switch required for testnet subscriptions
                </p>
                <p className="mt-1 text-xs text-amber-200/80">
                  Your wallet is currently on chain {chainId}. Switch to Sepolia (11155111) to
                  subscribe.
                </p>
                <button
                  type="button"
                  disabled={isSwitching}
                  onClick={() => switchChain({ chainId: TARGET_CHAIN.id })}
                  className="mt-3 min-h-[40px] w-full rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-[#09090D] hover:bg-amber-300 disabled:opacity-60"
                >
                  {isSwitching ? 'Switching Network...' : 'Switch to Sepolia'}
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              <a
                href={`https://sepolia.etherscan.io/address/${address}`}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-white/5"
              >
                <span>View on Etherscan</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  disconnect();
                  onClose();
                }}
                className="min-h-[42px] rounded-md border border-white/15 px-4 py-2 text-sm font-medium text-zinc-300 hover:border-[#FF6B57] hover:text-[#FF6B57]"
              >
                Disconnect
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div>
              <p className="mb-2.5 font-mono text-[11px] tracking-wider text-zinc-400">
                BROWSER &amp; IN-APP WALLETS
              </p>
              <div className="space-y-2.5">
                {uniqueConnectors.map((connector) => (
                  <button
                    key={connector.uid}
                    type="button"
                    disabled={isConnecting}
                    onClick={() => connect({ connector, chainId: TARGET_CHAIN.id })}
                    className="flex min-h-[48px] w-full items-center justify-between rounded-lg border border-white/15 bg-[#09090D] px-4 py-3 text-left text-sm font-medium text-white transition-colors hover:border-[#FF6B57] hover:bg-[#171923] disabled:opacity-60"
                  >
                    <span className="flex items-center gap-3">
                      <Wallet className="h-4 w-4 text-[#FF6B57]" />
                      <span>{connector.name}</span>
                    </span>
                    <span className="font-mono text-xs text-[#B7F000]">
                      {isConnecting ? 'Connecting...' : 'Sepolia'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-zinc-400">
                  <Smartphone className="h-3.5 w-3.5 text-[#B7F000]" />
                  <span>MOBILE WALLET APPS</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyDappUrl}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300 hover:text-white"
                >
                  {copiedDappUrl ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B7F000]" />
                      <span className="text-[#B7F000]">Link copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy dApp link</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {MOBILE_WALLETS.map((wallet) => (
                  <a
                    key={wallet.id}
                    href={wallet.buildUrl(currentUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between rounded-lg border border-white/15 bg-[#09090D] px-3 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#B7F000] hover:bg-[#171923]"
                  >
                    <span className="truncate">{wallet.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  </a>
                ))}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-500">
                Tap a mobile wallet above to open this page inside its built-in browser and connect
                on Sepolia.
              </p>
            </div>

            {!hasBrowserProvider && (
              <div className="rounded-lg border border-white/10 bg-[#09090D] p-3.5 text-xs leading-relaxed text-zinc-400">
                No browser wallet extension detected here. On mobile, tap a wallet app above; on
                desktop, install MetaMask, Rabby, or Coinbase Wallet.
              </div>
            )}

            {connectError && (
              <div className="rounded-lg border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-200">
                {connectError.message.split('\n')[0]}
              </div>
            )}

            <p className="text-xs text-zinc-500">
              Testnet funds have no monetary value. Get free Sepolia ETH from a public faucet before
              testing transactions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
