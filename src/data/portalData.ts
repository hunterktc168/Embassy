export type TabId = 'home' | 'gallery' | 'lore' | 'events' | 'me';

export type ThemeMode = 'light' | 'dark';

export type GalleryCategory = 'Architecture' | 'Civic' | 'Craft' | 'Fellowship';

export type GalleryRegion = 'United States' | 'Cambodia';

export type ArtworkVariant =
  | 'angkor-dawn'
  | 'bayon-faces'
  | 'royal-palace'
  | 'apsara-gold'
  | 'capitol'
  | 'silk-steel'
  | 'reunion'
  | 'potomac-dusk';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_angkor_heritage_1796353539302.jpg';
export const LORE_RELIEF_IMAGE_PATH = '/src/assets/images/lore_apsara_sandstone_1796353542293.jpg';

export interface GalleryPlate {
  id: string;
  accession: string;
  category: GalleryCategory;
  region: GalleryRegion;
  title: string;
  subtitle: string;
  year: string;
  location: string;
  medium: string;
  dimensions: string;
  description: string;
  provenance: string;
  artwork: ArtworkVariant;
  imageUrl?: string;
  featuredOnHome?: boolean;
}

export interface LoreChapter {
  id: string;
  chapterLabel: string;
  era: string;
  title: string;
  excerpt: string;
  readTime: string;
  pullQuote: string;
  paragraphs: string[];
  footnote: string;
  artwork: ArtworkVariant;
  imageUrl?: string;
}

export interface EmbassyEvent {
  id: string;
  title: string;
  city: 'Washington, D.C.' | 'Phnom Penh' | 'Long Beach' | 'Lowell';
  venue: string;
  dateLabel: string;
  timeLabel: string;
  category: string;
  description: string;
  seatsRemaining: number;
  dressCode: string;
}

export interface MemberProfile {
  name: string;
  title: string;
  chapter: string;
  memberId: string;
  sinceYear: string;
  standing: string;
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'angkor-dawn',
    accession: 'KE.2019.01',
    category: 'Architecture',
    region: 'Cambodia',
    title: 'Angkor Wat',
    subtitle: 'Lotus towers mirrored over the western moat at dawn',
    year: '2019',
    location: 'Siem Reap · Cambodia',
    medium: 'Silver-gelatin & warm gold archival print',
    dimensions: '64 × 88 cm',
    description:
      'Captured in the brief ten minutes before sunrise when the central prasat cuts against amber sky and the lotus moat holds a second temple inverted below.',
    provenance: 'Founding Acquisition · Donated by the Phnom Penh Heritage Circle, 2019.',
    artwork: 'angkor-dawn',
    imageUrl: '/src/assets/images/gallery_angkor_sunrise_1796353538130.jpg',
    featuredOnHome: true,
  },
  {
    id: 'the-capitol',
    accession: 'KE.2020.04',
    category: 'Civic',
    region: 'United States',
    title: 'The U.S. Capitol',
    subtitle: 'Neoclassical dome reflected in the Capitol Pool at twilight',
    year: '2020',
    location: 'Washington, D.C. · United States',
    medium: 'Architectural dusk archival print',
    dimensions: '64 × 88 cm',
    description:
      'A study of American civic belonging — honoring generations of Cambodian-American public servants, translators, and community advocates along the National Mall.',
    provenance: 'Commissioned for the Inaugural D.C. Chapter Reception, 2020.',
    artwork: 'capitol',
    imageUrl: '/src/assets/images/gallery_us_capitol_1796370704713.jpg',
    featuredOnHome: true,
  },
  {
    id: 'royal-palace',
    accession: 'KE.2021.06',
    category: 'Civic',
    region: 'Cambodia',
    title: 'Royal Palace',
    subtitle: 'Throne Hall spires illuminated against Phnom Penh twilight',
    year: '2021',
    location: 'Phnom Penh · Cambodia',
    medium: 'Nocturnal architectural color plate',
    dimensions: '64 × 88 cm',
    description:
      'Evening floodlights trace the tiered eaves and golden spire of the Throne Hall overlooking the Chaktomuk riverfront.',
    provenance: 'Phnom Penh Civic Monograph Folio, 2021.',
    artwork: 'royal-palace',
    imageUrl: '/src/assets/images/gallery_royal_palace_1796353540895.jpg',
    featuredOnHome: true,
  },
  {
    id: 'potomac-dusk',
    accession: 'KE.2022.02',
    category: 'Architecture',
    region: 'United States',
    title: 'Potomac Dusk',
    subtitle: 'Lincoln Memorial and Washington Monument across the Tidal Basin',
    year: '2022',
    location: 'Washington, D.C. · United States',
    medium: 'Landscape archival color plate',
    dimensions: '64 × 88 cm',
    description:
      'Looking across the Tidal Basin toward the Lincoln Memorial and Washington Monument at sunset, where spring blossoms and bronze light meet Potomac water.',
    provenance: 'Washington Chapter Permanent Collection, 2022.',
    artwork: 'potomac-dusk',
    imageUrl: '/src/assets/images/gallery_lincoln_potomac_1796370702795.jpg',
    featuredOnHome: true,
  },
  {
    id: 'bayon-faces',
    accession: 'KE.2022.08',
    category: 'Architecture',
    region: 'Cambodia',
    title: 'Bayon Sanctuary',
    subtitle: 'Four directions carved in quiet sandstone',
    year: '2022',
    location: 'Angkor Thom · Cambodia',
    medium: 'Architectural stone relief study',
    dimensions: '60 × 80 cm',
    description:
      'An exploration of stillness and composure across the carved faces of the Bayon sanctuary as morning light grazes centuries of sandstone patina.',
    provenance: 'Siem Reap Architectural Survey, 2022.',
    artwork: 'bayon-faces',
    imageUrl: '/src/assets/images/gallery_bayon_relief_1796353539655.jpg',
  },
  {
    id: 'merrimack-looms',
    accession: 'KE.2023.09',
    category: 'Craft',
    region: 'United States',
    title: 'Merrimack Mills',
    subtitle: 'Historic brick textile mills and steel bridge along the canal',
    year: '2023',
    location: 'Lowell, Massachusetts · United States',
    medium: 'Documentary architectural print',
    dimensions: '52 × 72 cm',
    description:
      'Along the Merrimack canals of Lowell, Cambodian-American families rebuilt civic and textile traditions inside historic New England brick mill neighborhoods.',
    provenance: 'Lowell Diaspora & Labor Heritage Retrospective, 2023.',
    artwork: 'silk-steel',
    imageUrl: '/src/assets/images/gallery_lowell_mills_1796370703819.jpg',
  },
  {
    id: 'apsara-gold',
    accession: 'KE.2024.11',
    category: 'Craft',
    region: 'Cambodia',
    title: 'Apsara Heritage',
    subtitle: 'Classical gold brocade & ceremonial mudra',
    year: '2024',
    location: 'Phnom Penh · Cambodia',
    medium: 'Studio portrait on archival cotton rag',
    dimensions: '52 × 72 cm',
    description:
      'Celebrating the lineage of classical Khmer royal ballet preserved across generations of master teachers and diaspora studios.',
    provenance: 'Performing Arts Preservation Fellowship, 2024.',
    artwork: 'apsara-gold',
    imageUrl: '/src/assets/images/gallery_apsara_gold_1796353540445.jpg',
  },
  {
    id: 'long-beach-avenue',
    accession: 'KE.2025.05',
    category: 'Fellowship',
    region: 'United States',
    title: 'Long Beach Boulevard',
    subtitle: 'Historic palm-lined civic storefronts and American flags at dusk',
    year: '2025',
    location: 'Long Beach, California · United States',
    medium: 'Urban documentary color plate',
    dimensions: '64 × 88 cm',
    description:
      'Honoring the West Coast heart of the Cambodian-American community in Long Beach — home to family enterprises, civic halls, and the largest Khmer population outside Southeast Asia.',
    provenance: 'Long Beach Chapter Founding Folio, 2025.',
    artwork: 'reunion',
    imageUrl: '/src/assets/images/gallery_long_beach_avenue_1796370704408.jpg',
  },
];

export const LORE_CHAPTERS: LoreChapter[] = [
  {
    id: 'long-bridge',
    chapterLabel: 'Chapter I',
    era: '1975 — Present',
    title: 'The Long Bridge Between Two Rivers',
    excerpt:
      'Discover the rich history and timeless lore of the Khmerican legacy — a living bridge of culture, resilience, and unity that endures through generations.',
    readTime: '4 min read',
    pullQuote:
      'It was carried in recipes, in krama cloth, in letters home — and in the names we gave our children.',
    paragraphs: [
      'From the refugee corridors of the late seventies to the embassy halls of today, the Khmerican story was never written in a single language. It began with families stepping onto tarmacs in winter coats with almost nothing in hand except a fold of hand-woven silk, an old photograph tucked inside a dictionary, and the cadence of two rivers in their memory.',
      'Across Stockton, Long Beach, Lowell, and Northern Virginia, kitchens became informal consulates. Elders spoke softly of Mekong floodplains and mango groves while younger generations learned to translate utility bills, courtroom forms, and college applications before dinner.',
      'The Khmerican Embassy was established in 2019 to give that unwritten archive a permanent home — not as a monument frozen in grief, but as a living salon where memory, craft, and civic stewardship reinforce one another.',
    ],
    footnote:
      'Archival Note 01: Oral histories recorded between 2019 and 2026 across 14 founding households in Washington, D.C., Massachusetts, California, and Phnom Penh.',
    artwork: 'angkor-dawn',
    imageUrl: '/src/assets/images/lore_apsara_sandstone_1796353542293.jpg',
  },
  {
    id: 'new-looms',
    chapterLabel: 'Chapter II',
    era: '1984 — 1998',
    title: 'New Looms in Lowell & Long Beach',
    excerpt:
      'How textile towns, corner bakeries, and neighborhood temples quietly rebuilt civic life block by block.',
    readTime: '5 min read',
    pullQuote:
      'A loom is patience made visible: thread crossing thread until a fragile line becomes shelter.',
    paragraphs: [
      'By the mid-eighties, former brick mill cities along the Merrimack and coastal avenues along Anaheim Street had begun to hum with Khmer signage, classical pinpeat rehearsals in converted garages, and late-night study tables.',
      'Parents who once navigated rice paddies or Phnom Penh ministries now mastered night shifts, garment benches, and small-business ledgers. Every modest triumph — a first mortgage, a high school valedictorian speech, a classical dance recital — was shared across extended kin networks.',
      'Those decades forged a distinct Khmerican sensibility: reverent toward ancestral craft yet unsentimental and inventive in how new institutions are built.',
    ],
    footnote:
      'Archival Note 02: Documented through the Lowell & Long Beach Community Ledger Project, Series B.',
    artwork: 'silk-steel',
    imageUrl: '/src/assets/images/gallery_lowell_mills_1796370703819.jpg',
  },
  {
    id: 'dual-tongues',
    chapterLabel: 'Chapter III',
    era: '2002 — 2015',
    title: 'Dual Tongues, Shared Tables',
    excerpt:
      'A second generation comes of age translating heritage into architecture, law, cinema, and public service.',
    readTime: '4 min read',
    pullQuote:
      'To belong to two shores is not to be divided — it is to hold twice as many horizons.',
    paragraphs: [
      'At the turn of the millennium, young Khmericans began returning to Cambodia as architects, filmmakers, physicians, and researchers, while peers in Washington stepped into Capitol offices, federal benches, and national museums.',
      'Rather than choosing between assimilation and nostalgia, this generation treated bilingual fluency as an aesthetic and intellectual instrument — pairing roasted lemongrass with mid-century glassware, and sandstone proportions with modern steel.',
      'Out of those conversations across time zones emerged the idea of a shared members’ society linking Washington, D.C. and Phnom Penh.',
    ],
    footnote:
      'Archival Note 03: Transcripts from the Biennial Potomac–Chaktomuk Fellows Roundtable.',
    artwork: 'capitol',
    imageUrl: '/src/assets/images/gallery_us_capitol_1796370704713.jpg',
  },
  {
    id: 'founding-embassy',
    chapterLabel: 'Chapter IV',
    era: '2019 — MMXXVI',
    title: 'The Founding of the Embassy',
    excerpt:
      'By invitation, by stewardship, and by the quiet conviction that culture endures when tended together.',
    readTime: '3 min read',
    pullQuote:
      'Heritage endures not because it is guarded behind glass, but because living hands set the table.',
    paragraphs: [
      'Founded in MMXIX as a private fellowship, the Khmerican Embassy convenes artists, historians, civic leaders, and patrons committed to preserving the shared story of Cambodia and the United States.',
      'Each season, the Embassy commissions new archival plates, hosts intimate salons in D.C. and Phnom Penh, and maintains a digital record accessible to members across continents.',
      'Whether attending a candlelit reading by the Potomac or a courtyard dinner near Wat Botum, every member carries forward the quiet dignity of two nations.',
    ],
    footnote:
      'Archival Note 04: Charter of the Khmerican Embassy, Ratified October MMXIX.',
    artwork: 'potomac-dusk',
    imageUrl: '/src/assets/images/gallery_lincoln_potomac_1796370702795.jpg',
  },
];

export const EMBASSY_EVENTS: EmbassyEvent[] = [
  {
    id: 'dc-solstice-salon',
    title: 'Winter Solstice Archival Salon',
    city: 'Washington, D.C.',
    venue: 'Dupont Circle Townhouse · Drawing Room',
    dateLabel: '18 Dec 2026',
    timeLabel: '19:00 EST',
    category: 'Fellowship & Reading',
    description:
      'An evening reading from Chapter I of the Chronicle accompanied by traditional chapei dang veng performance and heritage supper.',
    seatsRemaining: 14,
    dressCode: 'Evening Dark / Heritage Silk',
  },
  {
    id: 'pp-courtyard-dinner',
    title: 'Chaktomuk Courtyard Supper',
    city: 'Phnom Penh',
    venue: 'Villa Bassac Pavilion · Daun Penh',
    dateLabel: '09 Jan 2027',
    timeLabel: '18:30 ICT',
    category: 'Patron Dinner',
    description:
      'Annual winter reunion uniting visiting Washington fellows and Phnom Penh architects, weavers, and archivists under lantern light.',
    seatsRemaining: 9,
    dressCode: 'Ceremonial Smart',
  },
  {
    id: 'lb-textile-preview',
    title: 'Apsara & Silk: Curatorial Preview',
    city: 'Long Beach',
    venue: 'Anaheim Cultural Annex · Gallery B',
    dateLabel: '24 Jan 2027',
    timeLabel: '17:30 PST',
    category: 'Exhibition Preview',
    description:
      'Private member walkthrough of newly cataloged ikat weaves and classical dance portraits prior to public opening.',
    seatsRemaining: 22,
    dressCode: 'Cocktail Attire',
  },
  {
    id: 'lowell-oral-history',
    title: 'Merrimack Looms Oral History Night',
    city: 'Lowell',
    venue: 'Boott Cotton Hall · Archive Loft',
    dateLabel: '12 Feb 2027',
    timeLabel: '18:00 EST',
    category: 'Archive Symposium',
    description:
      'Elders and second-generation organizers share stories from forty years of Khmerican civic life in New England.',
    seatsRemaining: 18,
    dressCode: 'Smart Casual',
  },
];

export const DEFAULT_MEMBER: MemberProfile = {
  name: 'Sophea Sok',
  title: 'Fellow · Cultural Archive',
  chapter: 'Washington, D.C. · Phnom Penh',
  memberId: 'KE-2019-0418',
  sinceYear: 'MMXIX',
  standing: 'Active Patron',
};
