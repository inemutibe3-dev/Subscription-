import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import { Wallet } from 'lucide-react';
import { TARGET_CHAIN } from '../config/wagmi.ts';

interface HeaderProps {
  onOpenWallet: () => void;
}

function shortenAddress(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function Header({ onOpenWallet }: HeaderProps) {
  const { address, isConnected, chainId } = useAccount();
  const isWrongChain = isConnected && chainId !== TARGET_CHAIN.id;

  const { data: balanceData } = useBalance({
    address,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: Boolean(address),
    },
  });

  const shortBalance = balanceData?.value
    ? `${Number(formatEther(balanceData.value)).toFixed(3)} ETH`
    : '0.000 ETH';

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          KOMA<span className="text-[#FF6B57]">.</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400"
        >
          <a
            href="#artists"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Lineup
          </a>
          <a
            href="#editions"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Editions
          </a>
          <a
            href="#patronage"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Patronage
          </a>
          <a
            href="#contract-setup"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contract
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenWallet}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B57] ${
              isWrongChain
                ? 'bg-amber-400 text-[#09090D] hover:bg-amber-300'
                : isConnected
                  ? 'border border-white/15 bg-[#12131A] text-white hover:border-[#FF6B57] font-mono tabular-nums'
                  : 'bg-[#FF6B57] text-[#09090D] hover:bg-[#ff7f6e]'
            }`}
          >
            <Wallet className="h-3.5 w-3.5" />
            <span>
              {isWrongChain
                ? 'Switch to Sepolia'
                : isConnected && address
                  ? `${shortenAddress(address)} · ${shortBalance}`
                  : 'Connect wallet'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
