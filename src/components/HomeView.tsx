import { useState } from 'react';
import { BookOpen, ChevronRight, Moon, Sun } from 'lucide-react';
import {
  GALLERY_PLATES,
  HERO_IMAGE_PATH,
  LORE_CHAPTERS,
  LORE_RELIEF_IMAGE_PATH,
  type GalleryPlate,
  type TabId,
  type ThemeMode,
} from '../data/portalData';
import {
  AngkorHorizonSilhouette,
  HeritageMedia,
  LotusDivider,
  LotusGlyph,
} from './ArtworkSvg';

interface HomeViewProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onNavigate: (tab: TabId) => void;
  onSelectPlate: (plate: GalleryPlate) => void;
  onOpenLegal: (section: 'privacy' | 'terms' | 'contact') => void;
}

export function HomeView({
  theme,
  onChangeTheme,
  onNavigate,
  onSelectPlate,
  onOpenLegal,
}: HomeViewProps) {
  const [heroError, setHeroError] = useState(false);
  const [reliefError, setReliefError] = useState(false);
  const homePlates = GALLERY_PLATES.filter((p) => p.featuredOnHome);
  const leadChapter = LORE_CHAPTERS[0];

  return (
    <div className="w-full">
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[460px] md:min-h-[530px] flex flex-col justify-between overflow-hidden">
        {/* Background heritage photograph with SVG fallback */}
        {!heroError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt="Carved Bayon sandstone face beside Angkor Wat reflected in golden sunrise water"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1e2636] via-[#5c482e] to-[#f7f1e5] dark:to-[#06090f]"
          />
        )}

        {/* Theme-matched atmospheric scrim & smooth bottom edge fade into page canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-[#f7f1e5]/25 to-[#f7f1e5] dark:from-[#06090f]/45 dark:via-[#06090f]/55 dark:to-[#06090f]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#f7f1e5] via-[#f7f1e5]/88 to-transparent dark:from-[#06090f] dark:via-[#06090f]/85 dark:to-transparent"
        />

        {/* Top Bar Inside Hero: Dual-Theme Switcher (Ivory / Obsidian) */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-10 pt-4 flex justify-end">
          <div
            role="group"
            aria-label="Portal appearance theme"
            className="inline-flex items-center gap-1 p-1 rounded-full border border-[#b99550]/35 dark:border-[#c9a24d]/35 bg-[#f7f1e5]/88 dark:bg-[#06090f]/80 backdrop-blur-md shadow-sm"
          >
            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                theme === 'light'
                  ? 'bg-[#9a6f21] text-[#fbf8f2] shadow-xs'
                  : 'text-[#5c4f3d] hover:text-[#1f1912] dark:text-[#a8b2c2] dark:hover:text-[#f5efe4]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Ivory</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                theme === 'dark'
                  ? 'bg-[#c9a24d] text-[#06090f] font-semibold shadow-xs'
                  : 'text-[#5c4f3d] hover:text-[#1f1912] dark:text-[#a8b2c2] dark:hover:text-[#f5efe4]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Obsidian</span>
            </button>
          </div>
        </div>

        {/* Centered Mockup Editorial Lockup */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-5 md:px-10 pt-24 pb-8 text-center">
          <p className="font-serif text-lg sm:text-xl font-medium text-[#755112] dark:text-[#e5bf6e] mb-1 drop-shadow-[0_1px_12px_rgba(247,241,229,0.9)] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            Welcome to the
          </p>

          <h1 className="font-serif text-[36px] sm:text-5xl md:text-6xl font-semibold leading-[1.06] tracking-tight text-[#1f1912] dark:text-[#fbf6ec] text-balance mb-3 drop-shadow-[0_1px_18px_rgba(247,241,229,0.85)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            Khmerican Embassy
            <br />
            Member Portal
          </h1>

          <p className="font-serif italic text-lg sm:text-xl text-[#8e651d] dark:text-[#e5bf6e] mb-6">
            Connect. Belong. Thrive.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#9a6f21] text-[#fbf8f2] dark:bg-gradient-to-b dark:from-[#f0d69c] dark:via-[#d3ab5c] dark:to-[#b3893a] dark:text-[#120d04] text-xs font-semibold tracking-wider shadow-md transition-transform duration-150 active:scale-[0.97] hover:brightness-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
            >
              Upcoming Gatherings
            </button>
            <button
              type="button"
              onClick={() => onNavigate('me')}
              className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#8e651d]/45 dark:border-[#c9a24d]/45 bg-[#f7f1e5]/75 dark:bg-[#0b111c]/75 backdrop-blur-md text-xs font-medium tracking-wider text-[#2a1f12] dark:text-[#f5efe4] hover:border-[#8e651d] dark:hover:border-[#e5bf6e] transition-colors duration-150 active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
            >
              Member Pass
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <LotusDivider className="my-4 md:my-6" />

        {/* ══ GALLERY SECTION ══ */}
        <section className="pt-2 pb-6 md:pb-10">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div className="flex items-center gap-2.5">
              <LotusGlyph className="w-7 h-6 text-[#9a6f21] dark:text-[#e5bf6e] shrink-0" />
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#2a1f12] dark:text-[#e5bf6e]">
                Gallery
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1 min-h-[44px] pl-3 text-sm font-medium text-[#2a1f12] dark:text-[#f5efe4] hover:text-[#8e651d] dark:hover:text-[#e5bf6e] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4 text-[#8e651d] dark:text-[#e5bf6e]" strokeWidth={1.8} />
            </button>
          </div>

          {/* Horizontal snap rail on mobile (like mockup), 4-column showcase on desktop */}
          <div className="flex md:grid md:grid-cols-4 gap-3 md:gap-5 overflow-x-auto md:overflow-visible -mx-5 px-5 md:mx-0 md:px-0 pb-2 snap-x snap-mandatory no-scrollbar">
            {homePlates.map((plate) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => onSelectPlate(plate)}
                className="group relative flex-none w-[154px] sm:w-[178px] md:w-auto aspect-[4/3] md:aspect-[4/4] rounded-xl overflow-hidden border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#e8dfd0] dark:bg-[#0e1728] text-left snap-start shadow-[0_8px_22px_-12px_rgba(31,25,18,0.32)] dark:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.9)] transition-all duration-200 hover:border-[#9a6f21] dark:hover:border-[#e5bf6e]/65 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
              >
                <HeritageMedia
                  imageUrl={plate.imageUrl}
                  fallbackVariant={plate.artwork}
                  alt={plate.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-2.5 md:p-3.5">
                  <span className="block font-serif text-sm md:text-base font-semibold text-[#fbf6ec] leading-tight">
                    {plate.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ══ HISTORY & LORE SECTION (Split Composition with Faded Sandstone Relief) ══ */}
        <section className="relative py-6 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 relative z-10">
              <div className="flex items-center gap-2.5 mb-3.5">
                <BookOpen
                  className="w-6 h-6 text-[#9a6f21] dark:text-[#e5bf6e] shrink-0"
                  strokeWidth={1.65}
                />
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#2a1f12] dark:text-[#e5bf6e]">
                  History and Lore
                </h2>
              </div>

              <p className="text-[15px] md:text-base leading-relaxed text-[#3f3425] dark:text-[#d5dce6] font-light max-w-lg mb-5">
                {leadChapter.excerpt}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('lore')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full border border-[#9a6f21]/60 dark:border-[#c9a24d]/60 bg-[#f7f1e5]/70 dark:bg-[#0b111c]/70 text-sm font-medium text-[#755112] dark:text-[#e5bf6e] hover:bg-[#9a6f21]/10 dark:hover:bg-[#c9a24d]/12 transition-colors active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
              >
                <span>Learn More</span>
                <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>

            {/* Carved Sandstone Apsara Relief faded smoothly into background canvas */}
            <div className="md:col-span-5 relative h-52 sm:h-64 md:h-72 overflow-hidden rounded-2xl md:rounded-none">
              {!reliefError ? (
                <img
                  src={LORE_RELIEF_IMAGE_PATH}
                  alt="Carved Khmer sandstone Apsara bas-relief"
                  referrerPolicy="no-referrer"
                  onError={() => setReliefError(true)}
                  className="w-full h-full object-cover object-center opacity-85 dark:opacity-75"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#dfd3bd] to-[#cbb794] dark:from-[#161c28] dark:to-[#080d18]" />
              )}
              {/* Four-edge soft vignette blending into light ivory or dark obsidian */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#f7f1e5] via-transparent to-[#f7f1e5]/40 dark:from-[#06090f] dark:via-transparent dark:to-[#06090f]/45"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#f7f1e5] via-transparent to-[#f7f1e5] dark:from-[#06090f] dark:via-transparent dark:to-[#06090f]"
              />
            </div>
          </div>
        </section>

        <LotusDivider className="my-4 md:my-6" />

        {/* ══ SOCIAL / COMMUNITY ROW (Centered Circular Rings matching Mockup) ══ */}
        <section className="pt-4 pb-6 text-center">
          <div className="flex items-start justify-center gap-10 sm:gap-16">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 min-w-[96px] focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded-xl p-1"
            >
              <span className="w-12 h-12 rounded-full border border-[#9a6f21]/70 dark:border-[#c9a24d]/75 bg-[#f2ead9] dark:bg-[#0d1421] grid place-items-center text-[#755112] dark:text-[#e5bf6e] transition-transform duration-150 group-hover:scale-105 group-active:scale-95 shadow-sm">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.1-2.4-.1-2.4 0-4 1.45-4 4.1v2.3H7.6V13h2.7v8z" />
                </svg>
              </span>
              <span className="text-xs font-medium text-[#3f3425] dark:text-[#d5dce6] leading-snug">
                Follow Us
                <br />
                on Facebook
              </span>
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 min-w-[96px] focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded-xl p-1"
            >
              <span className="w-12 h-12 rounded-full border border-[#9a6f21]/70 dark:border-[#c9a24d]/75 bg-[#f2ead9] dark:bg-[#0d1421] grid place-items-center text-[#755112] dark:text-[#e5bf6e] transition-transform duration-150 group-hover:scale-105 group-active:scale-95 shadow-sm">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 9.6H3.9V20h2.7zM5.25 4a1.62 1.62 0 1 0 0 3.24A1.62 1.62 0 0 0 5.25 4zM20.1 20h-2.7v-5.55c0-1.4-.5-2.32-1.72-2.32-.94 0-1.5.63-1.75 1.24-.09.22-.11.52-.11.83V20h-2.7s.04-9.4 0-10.4h2.7v1.47c.36-.55 1-1.34 2.45-1.34 1.79 0 3.13 1.17 3.13 3.68z" />
                </svg>
              </span>
              <span className="text-xs font-medium text-[#3f3425] dark:text-[#d5dce6] leading-snug">
                Connect on
                <br />
                LinkedIn
              </span>
            </a>
          </div>
        </section>
      </div>

      {/* ══ ANGKOR HORIZON SILHOUETTE FOOTER BANNER ══ */}
      <footer className="relative mt-2 overflow-hidden">
        <div className="relative h-32 sm:h-36 flex flex-col items-center justify-end pb-4">
          <AngkorHorizonSilhouette className="absolute inset-0 w-full h-full text-[#2a2216] dark:text-[#04070d]" />
          <div className="relative z-10 text-center px-4">
            <p className="font-serif text-sm sm:text-base font-medium tracking-wide text-[#f7f1e5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              Khmerican Embassy Member Portal
            </p>
          </div>
        </div>

        <div className="bg-[#2a2216] dark:bg-[#04070d] text-[#d6cbb7] dark:text-[#7b8698] py-4 px-5 text-center border-t border-[#c9a24d]/15">
          <div className="flex justify-center items-center gap-6 mb-1.5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="min-h-[40px] px-2 text-xs hover:text-[#f0d69c] transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="min-h-[40px] px-2 text-xs hover:text-[#f0d69c] transition-colors"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('contact')}
              className="min-h-[40px] px-2 text-xs hover:text-[#f0d69c] transition-colors"
            >
              Contact
            </button>
          </div>
          <p className="text-[11px] opacity-80">
            © MMXXVI Khmerican Embassy · Washington, D.C. · Phnom Penh
          </p>
        </div>
      </footer>
    </div>
  );
}
