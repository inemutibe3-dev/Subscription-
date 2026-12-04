export interface SubscriptionTier {
  id: number;
  name: string;
  priceEth: string;
  priceUsdc: string;
  cadence: string;
  summary: string;
  deliverables: string[];
}

export interface Artist {
  id: string;
  contractArtistId: number;
  sideLabel: string;
  name: string;
  discipline: 'Sound' | 'Sculpture' | 'Visual';
  subGenre: string;
  location: string;
  activeSince: string;
  patronCount: number;
  payoutAddress: `0x${string}`;
  portraitUrl: string;
  artworkUrl: string;
  artworkTitle: string;
  artworkMedium: string;
  artworkDimensions: string;
  bio: string;
  statement: string;
  latestRelease: string;
  tiers: SubscriptionTier[];
}

export const HERO_FEATURE_IMAGE =
  '/src/assets/images/artist_mara_red_stage_1796363063500.jpg';

export const ARTISTS: Artist[] = [
  {
    id: 'mara-vale',
    contractArtistId: 1,
    sideLabel: 'SIDE A / 01',
    name: 'Mara Vale',
    discipline: 'Sound',
    subGenre: 'Alt-Pop',
    location: 'Brooklyn',
    activeSince: '2021',
    patronCount: 312,
    payoutAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    portraitUrl: '/src/assets/images/artist_mara_red_stage_1796363063500.jpg',
    artworkUrl: '/src/assets/images/artist_mara_red_stage_1796363063500.jpg',
    artworkTitle: 'After the Encore — Live Room Session IV',
    artworkMedium: '24-bit analog tape vocal stems & raw demo cuts',
    artworkDimensions: '48 kHz Lossless · Monthly Drop',
    bio: 'Songs for the hours after the encore.',
    statement:
      'Direct listener backing funds late-night studio sessions, raw acoustic voice notes, and vinyl pressings without label interference.',
    latestRelease: 'Nightshift Cut 04 (Unreleased Tape Demo)',
    tiers: [
      {
        id: 1,
        name: 'Backstage Pass',
        priceEth: '0.002',
        priceUsdc: '5',
        cadence: '30 days',
        summary: 'First listen to new demos, monthly voice notes, and live-room session cuts.',
        deliverables: [
          'First listen to new demos',
          'Monthly voice notes',
          'Live-room session cuts',
        ],
      },
      {
        id: 2,
        name: 'Studio Circle',
        priceEth: '0.008',
        priceUsdc: '15',
        cadence: '30 days',
        summary: 'Isolated vocal stems, lyric sheets, and early ticket access for basement shows.',
        deliverables: [
          'Everything in Backstage Pass',
          'Isolated vocal & guitar stems',
          'Early underground show access',
        ],
      },
      {
        id: 3,
        name: 'Record Patron',
        priceEth: '0.02',
        priceUsdc: '40',
        cadence: '30 days',
        summary: 'Numbered test-press 7-inch vinyl allocation plus liner notes credit.',
        deliverables: [
          'Everything in Studio Circle',
          'Quarterly test-press 7" vinyl',
          'Name in album liner notes',
        ],
      },
    ],
  },
  {
    id: 'juno-static',
    contractArtistId: 2,
    sideLabel: 'SIDE B / 02',
    name: 'Juno Static',
    discipline: 'Sound',
    subGenre: 'Electronic',
    location: 'London',
    activeSince: '2019',
    patronCount: 248,
    payoutAddress: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
    portraitUrl: '/src/assets/images/artist_juno_blue_synth_1796363063849.jpg',
    artworkUrl: '/src/assets/images/artist_juno_blue_synth_1796363063849.jpg',
    artworkTitle: 'Eurorack Voltage Study IX',
    artworkMedium: 'Modular synthesis, analog clock sequencing, WAV stems',
    artworkDimensions: '24-bit Stems · Patch Diagrams',
    bio: 'A little closer to the machines behind the music.',
    statement:
      'Patrons get direct access to unedited hardware jams, isolated drum & bass stems, and full modular routing sheets every month.',
    latestRelease: 'Subharmonic Patch 12 — Hackney Live Cut',
    tiers: [
      {
        id: 1,
        name: 'Signal Feed',
        priceEth: '0.002',
        priceUsdc: '5',
        cadence: '30 days',
        summary: 'Unreleased studio sketches, track stems, and live modular patch notes.',
        deliverables: [
          'Unreleased studio sketches',
          'Track stems and breakdowns',
          'Live patch notes',
        ],
      },
      {
        id: 2,
        name: 'Rack Patron',
        priceEth: '0.01',
        priceUsdc: '20',
        cadence: '30 days',
        summary: 'Monthly sample packs recorded straight from analog tape and spring tanks.',
        deliverables: [
          'Everything in Signal Feed',
          'Royalty-free modular sample pack',
          'Monthly live studio stream',
        ],
      },
      {
        id: 3,
        name: 'Hardware Collector',
        priceEth: '0.025',
        priceUsdc: '50',
        cadence: '30 days',
        summary: 'Hand-dubbed chrome cassettes and custom synth stems for film or sets.',
        deliverables: [
          'Everything in Rack Patron',
          'Quarterly dubbed chrome cassette',
          'Custom stem licensing',
        ],
      },
    ],
  },
  {
    id: 'sora-takahashi',
    contractArtistId: 3,
    sideLabel: 'SIDE C / 03',
    name: 'Sora Takahashi',
    discipline: 'Sculpture',
    subGenre: 'Metal & Sound',
    location: 'Kyoto',
    activeSince: '2020',
    patronCount: 164,
    payoutAddress: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
    portraitUrl: '/src/assets/images/artist_sora_amber_vinyl_1796363064065.jpg',
    artworkUrl: '/src/assets/images/artwork_kinetic_ceramic_1796362500218.jpg',
    artworkTitle: 'Resonant Steel & Stoneware IV',
    artworkMedium: 'Brushed steel armature, stoneware, contact mic recordings',
    artworkDimensions: '44 × 28 × 28 cm · Edition of 12',
    bio: 'Sculptural sound objects forged in raw steel and kiln-fired clay.',
    statement:
      'Every month subscribers receive acoustic recordings struck from new metal sculptures alongside fabrication schematics.',
    latestRelease: 'Foundry Study 07: Steel Acoustic Plates',
    tiers: [
      {
        id: 1,
        name: 'Workshop Feed',
        priceEth: '0.002',
        priceUsdc: '5',
        cadence: '30 days',
        summary: 'Foundry diaries, contact-mic recordings, and raw fabrication photography.',
        deliverables: [
          'Monthly workshop diaries',
          'Contact-mic sound packs',
          '3D maquette previews',
        ],
      },
      {
        id: 2,
        name: 'Foundry Patron',
        priceEth: '0.012',
        priceUsdc: '22',
        cadence: '30 days',
        summary: 'High-res photogrammetry files and priority claim on numbered metal works.',
        deliverables: [
          'Everything in Workshop Feed',
          'Photogrammetry object scans',
          'Collector edition priority',
        ],
      },
    ],
  },
  {
    id: 'elena-vance',
    contractArtistId: 4,
    sideLabel: 'SIDE D / 04',
    name: 'Elena Vance',
    discipline: 'Visual',
    subGenre: 'Darkroom & Print',
    location: 'Berlin',
    activeSince: '2021',
    patronCount: 205,
    payoutAddress: '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65',
    portraitUrl: '/src/assets/images/artist_elena_mono_print_1796363064762.jpg',
    artworkUrl: '/src/assets/images/artwork_risograph_monograph_1796362500285.jpg',
    artworkTitle: 'Strata 03 — Darkroom Woodcut Series',
    artworkMedium: 'Hand-pulled archival ink on heavyweight cotton rag',
    artworkDimensions: '70 × 50 cm · Edition of 25',
    bio: 'Monochrome woodcuts and nocturnal darkroom prints from Kreuzberg.',
    statement:
      'Subscriptions underwrite archival cotton paper and ink runs, giving patrons first access to numbered test pulls.',
    latestRelease: 'Strata 03: Night Pressings & Contact Sheets',
    tiers: [
      {
        id: 1,
        name: 'Darkroom Member',
        priceEth: '0.002',
        priceUsdc: '5',
        cadence: '30 days',
        summary: 'High-res contact sheets, press proofs, and zine PDF releases.',
        deliverables: [
          'Monthly contact sheets',
          'Digital zine editions',
          '48h early print access',
        ],
      },
      {
        id: 2,
        name: 'Print Collector',
        priceEth: '0.01',
        priceUsdc: '18',
        cadence: '30 days',
        summary: 'Signed risograph test pull mailed quarterly plus monograph credit.',
        deliverables: [
          'Everything in Darkroom Member',
          'Quarterly signed test pull',
          'Monograph colophon credit',
        ],
      },
    ],
  },
];
