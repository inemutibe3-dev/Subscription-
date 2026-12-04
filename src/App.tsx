import { useCallback, useState } from 'react';
import { type Address } from 'viem';
import { useCallback, useState } from 'react';
import { type Address } from 'viem';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Disc3, ExternalLink } from 'lucide-react';
import { ARTISTS, HERO_FEATURE_IMAGE, type Artist } from './data/artists.ts';
import {
  SUBSCRIPTION_CONTRACT_ADDRESS,
  isContractConfigured,
} from './config/contract.ts'; // Updates automatically via the new contract.ts
import { Header } from './components/Header.tsx';
import { WalletModal } from './components/WalletModal.tsx';
import { SubscribeModal } from './components/SubscribeModal.tsx'; // NEW SUBSCRIBE MODAL
import { LightboxModal } from './components/LightboxModal.tsx';
import { ContractGuideSection } from './components/ContractGuideSection.tsx';
import { SuccessToast, type ToastNotice } from './components/SuccessToast.tsx';

// ... Rest of your App.tsx stays exactly the same
// (Assuming your original App.tsx code is pasted here verbatim)
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Disc3, ExternalLink } from 'lucide-react';
import { ARTISTS, HERO_FEATURE_IMAGE, type Artist } from './data/artists.ts';
import {
  SUBSCRIPTION_CONTRACT_ADDRESS,
  isContractConfigured,
} from './config/contract.ts';
import { Header } from './components/Header.tsx';
import { WalletModal } from './components/WalletModal.tsx';
import { SubscribeModal } from './components/SubscribeModal.tsx';
import { LightboxModal } from './components/LightboxModal.tsx';
import { ContractGuideSection } from './components/ContractGuideSection.tsx';
import { SuccessToast, type ToastNotice } from './components/SuccessToast.tsx';

type DisciplineFilter = 'All' | 'Sound' | 'Sculpture' | 'Visual';

interface LocalSubscriptionRecord {
  tierName: string;
  txHash?: string;
}

export default function App() {
  const [filter, setFilter] = useState<DisciplineFilter>('All');
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [subscribeTarget, setSubscribeTarget] = useState<{
    artist: Artist;
    tierId?: number;
  } | null>(null);
  const [lightboxArtist, setLightboxArtist] = useState<Artist | null>(null);
  const [customContractAddress, setCustomContractAddress] = useState<Address | undefined>(
    undefined
  );
  const [subscriptions, setSubscriptions] = useState<Record<string, LocalSubscriptionRecord>>({});
  const [successToast, setSuccessToast] = useState<ToastNotice | null>(null);

  const activeAddress = customContractAddress ?? SUBSCRIPTION_CONTRACT_ADDRESS;
  const contractReady = isContractConfigured(activeAddress);

  const filteredArtists =
    filter === 'All' ? ARTISTS : ARTISTS.filter((a) => a.discipline === filter);

  const handleSubscribedLocally = useCallback(
    (artistId: string, artistName: string, tierName: string, txHash?: string) => {
      setSubscriptions((prev) => ({
        ...prev,
        [artistId]: { tierName, txHash },
      }));
      setSuccessToast({
        id: Date.now(),
        title: `Subscribed to ${artistName}`,
        description: `Your ${tierName} membership transaction has been confirmed on Ethereum Sepolia.`,
        txHash,
      });
    },
    []
  );

  const scrollToContractGuide = () => {
    document.getElementById('contract-setup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090D] text-[#F5F5F7]">
      <Header onOpenWallet={() => setIsWalletModalOpen(true)} />

      <main className="editorial-grid-bg">
        {/* Full-Bleed Atmospheric Dark Hero */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <img
              src={HERO_FEATURE_IMAGE}
              alt="Artist singing in moody red studio lighting"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-right opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090D] via-[#09090D]/80 to-[#09090D]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-[#09090D]/40" />
          </div>

          <div className="relative mx-auto flex min-h-[540px] max-w-[1200px] flex-col justify-between px-6 pt-14 pb-10 lg:min-h-[620px] lg:pt-20">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-wider">
                <span className="text-[#B7F000]">INDEPENDENT ARTIST MEMBERSHIPS</span>
                <span className="text-zinc-400">ISSUE 001 / SEP 2026</span>
              </div>

              <h1 className="mt-5 font-display text-6xl font-bold uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[6.25rem] [text-wrap:balance]">
                THE FRONT
                <span className="block text-[#FF6B57]">ROW IS YOURS.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-300">
                Get closer to the music and studio work. Back the artists making it, before the
                next room fills up.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#artists"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FF6B57] px-5 py-2.5 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Meet the artists</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <Disc3 className="h-4 w-4 text-[#B7F000]" />
                  <span>ON-CHAIN MEMBERSHIPS · TESTNET</span>
                </span>
              </div>
            </div>

            <div className="mt-16 flex items-end justify-between border-t border-white/10 pt-5 font-mono text-xs">
              <div>
                <p className="text-zinc-400">YOUR SUPPORT</p>
                <p className="mt-0.5 font-medium text-white">THEIR NEXT RECORD</p>
              </div>
              <p className="tabular-nums text-white">A–D / 26</p>
            </div>
          </div>
        </section>

        {/* Lineup Section: Pick your frequency. */}
        <section id="artists" className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#B7F000]">
                THE CURRENT LINEUP
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Pick your frequency.
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
              <div
                role="group"
                aria-label="Filter artists by discipline"
                className="flex flex-wrap items-center gap-1 rounded-md border border-white/10 bg-[#12131A] p-1"
              >
                {(['All', 'Sound', 'Sculpture', 'Visual'] as DisciplineFilter[]).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`min-h-[34px] rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FF6B57] text-[#09090D] font-semibold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-display text-4xl font-bold tabular-nums text-[#FF6B57]">
                  0{filteredArtists.length}
                </span>
                <div className="font-mono text-[10px] leading-tight text-zinc-400">
                  <p>INDEPENDENT</p>
                  <p>ARTISTS</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Editorial Artist Cards */}
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {filteredArtists.map((artist) => {
              const activeSub = subscriptions[artist.id];
              const baseTier = artist.tiers[0];
              return (
                <article
                  key={artist.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-[#12131A]"
                >
                  <div>
                    {/* Atmospheric Portrait with Side Index */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090D]">
                      <img
                        src={artist.portraitUrl}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-black/35" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px]">
                        <span className="rounded bg-[#FF6B57] px-2 py-1 font-semibold text-[#09090D]">
                          {artist.sideLabel}
                        </span>
                        <span className="text-zinc-200">KOMA / ARTIST FILE</span>
                      </div>
                    </div>

                    <div className="px-6 pt-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs text-[#B7F000]">
                            {artist.subGenre.toUpperCase()} · {artist.location.toUpperCase()}
                          </p>
                          <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white">
                            {artist.name}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => setLightboxArtist(artist)}
                          aria-label={`Preview ${artist.name} release`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#09090D] text-[#FF6B57] hover:border-[#FF6B57] transition-colors"
                        >
                          <Disc3 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-3 text-sm text-zinc-400">{artist.bio}</p>

                      <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4 font-mono text-xs">
                        <span className="text-white">MONTHLY MEMBERSHIP</span>
                        <span className="tabular-nums text-zinc-400">
                          {baseTier.priceUsdc} USDC · {baseTier.priceEth} ETH
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                        {baseTier.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span className="font-mono text-xs text-[#FF6B57]" aria-hidden="true">
                              +
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-6">
                    {activeSub && (
                      <div className="mb-3 flex items-center justify-between text-xs text-[#B7F000]">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="h-4 w-4" />
                          Active · {activeSub.tierName}
                        </span>
                        {activeSub.txHash && (
                          <a
                            href={`https://sepolia.etherscan.io/tx/${activeSub.txHash}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono underline"
                          >
                            <span>Receipt</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubscribeTarget({ artist, tierId: baseTier.id })}
                      className="flex min-h-[44px] w-full items-center justify-between rounded-md bg-[#FF6B57] px-4 py-2.5 text-sm font-semibold text-[#09090D] hover:bg-[#ff7f6e] transition-colors"
                    >
                      <span>Subscribe to {artist.name.split(' ')[0]}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Subtle Section Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-white/10 bg-[#12131A] py-3 font-mono text-xs text-zinc-400"
        >
          <div className="animate-marquee gap-8 whitespace-nowrap">
            <span>selected studios · monthly releases · direct patronage · sepolia testnet</span>
            <span>selected studios · monthly releases · direct patronage · sepolia testnet</span>
            <span>selected studios · monthly releases · direct patronage · sepolia testnet</span>
            <span>selected studios · monthly releases · direct patronage · sepolia testnet</span>
          </div>
        </div>

        {/* Studio Editions Showcase */}
        <section id="editions" className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#B7F000]">
                RECENT ARCHIVE DROPS
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                Closer to the machines &amp; darkroom.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Click any studio edition to inspect full release specs and subscriber deliverables.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxArtist(ARTISTS[2])}
              className="group overflow-hidden rounded-lg border border-white/10 bg-[#12131A] text-left lg:col-span-7"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#09090D]">
                <img
                  src={ARTISTS[2].artworkUrl}
                  alt={ARTISTS[2].artworkTitle}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-white/10 p-6">
                <div>
                  <p className="font-mono text-xs text-[#B7F000]">
                    {ARTISTS[2].name.toUpperCase()} · {ARTISTS[2].artworkDimensions}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {ARTISTS[2].artworkTitle}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{ARTISTS[2].artworkMedium}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-[#FF6B57] transition-colors" />
              </div>
            </button>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <button
                type="button"
                onClick={() => setLightboxArtist(ARTISTS[3])}
                className="group overflow-hidden rounded-lg border border-white/10 bg-[#12131A] text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#09090D]">
                  <img
                    src={ARTISTS[3].artworkUrl}
                    alt={ARTISTS[3].artworkTitle}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 border-t border-white/10 p-5">
                  <div>
                    <p className="font-mono text-xs text-[#B7F000]">
                      {ARTISTS[3].name.toUpperCase()} · {ARTISTS[3].artworkDimensions}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {ARTISTS[3].artworkTitle}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-[#FF6B57] transition-colors" />
                </div>
              </button>

              <div
                id="patronage"
                className="flex flex-1 flex-col justify-between rounded-lg border border-white/10 bg-[#12131A] p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#FF6B57]">HOW ON-CHAIN BACKING WORKS</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Wallet to contract. Zero middlemen.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Connect on Sepolia, approve exact USDC allowance (or pay in Sepolia ETH), and
                    confirm <code className="font-mono text-xs text-white">subscribe(artistId, tierId)</code>{' '}
                    directly against your contract.
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                  <span>CHAIN 11155111</span>
                  <button
                    type="button"
                    onClick={scrollToContractGuide}
                    className="font-semibold text-[#B7F000] hover:underline"
                  >
                    Contract Setup →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Acid-Lime Statement & Contract Status Band */}
        <section className="bg-[#B7F000] py-12 text-[#09090D]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#09090D]/75">
                SEPOLIA / TESTNET
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">
                Good music.
                <span className="block">Closer than ever.</span>
              </h2>
            </div>

            <div className="w-full max-w-md rounded-md border border-[#09090D]/25 bg-[#B7F000] p-5 lg:w-auto lg:min-w-[380px]">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#09090D]">
                {contractReady ? 'CONTRACT ACTIVE' : 'CONTRACT NOT CONFIGURED'}
              </p>
              <p className="mt-1 text-sm text-[#09090D]/85">
                {contractReady
                  ? `Live Sepolia target: ${activeAddress.slice(0, 10)}...${activeAddress.slice(-6)}`
                  : 'Subscriptions are paused until a contract is configured.'}
              </p>
              <button
                type="button"
                onClick={scrollToContractGuide}
                className="mt-3 text-xs font-semibold text-[#09090D] underline underline-offset-4 hover:opacity-75"
              >
                {contractReady ? 'Inspect ABI & Contract Settings' : 'Add Contract & ABI Below'}
              </button>
            </div>
          </div>
        </section>

        {/* Developer Contract Setup Section */}
        <ContractGuideSection
          customContractAddress={customContractAddress}
          onApplyCustomContractAddress={setCustomContractAddress}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#09090D] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="font-display text-lg font-bold text-white">
              KOMA<span className="text-[#FF6B57]">.</span>
            </span>
            <span>Independent art &amp; music, in good company.</span>
          </div>
          <span className="text-[#B7F000]">SEPOLIA TESTNET</span>
        </div>
      </footer>

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
      />

      <SubscribeModal
        artist={subscribeTarget?.artist ?? null}
        initialTierId={subscribeTarget?.tierId}
        customContractAddress={customContractAddress}
        onClose={() => setSubscribeTarget(null)}
        onOpenWallet={() => setIsWalletModalOpen(true)}
        onJumpToContractGuide={scrollToContractGuide}
        onSubscribedLocally={handleSubscribedLocally}
      />

      <LightboxModal
        artist={lightboxArtist}
        onClose={() => setLightboxArtist(null)}
        onSubscribe={(artist) =>
          setSubscribeTarget({ artist, tierId: artist.tiers[0]?.id })
        }
      />

      <SuccessToast
        toast={successToast}
        onDismiss={() => setSuccessToast(null)}
      />
    </div>
  );
}
