import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Moon, Search, Sun, X } from 'lucide-react';
import {
  EMBASSY_EVENTS,
  GALLERY_PLATES,
  LORE_CHAPTERS,
  type GalleryPlate,
  type TabId,
  type ThemeMode,
} from '../data/portalData';
import { EmbassyEmblem, HeritageMedia } from './ArtworkSvg';

/* ── Plate Accession Detail Sheet ────────────────────────────────────────────── */
interface PlateDetailModalProps {
  plate: GalleryPlate | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function PlateDetailModal({
  plate,
  isSaved,
  onToggleSave,
  onClose,
}: PlateDetailModalProps) {
  useEffect(() => {
    if (!plate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plate, onClose]);

  if (!plate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={plate.title}
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/75 backdrop-blur-sm p-0 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl md:rounded-2xl border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#f7f1e5] dark:bg-[#080d18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:hidden w-10 h-1 rounded-full bg-[#9a6f21]/30 dark:bg-[#c9a24d]/30 mx-auto mt-3" />

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[340px] bg-[#efe7d7] dark:bg-[#05080f]">
            <HeritageMedia
              imageUrl={plate.imageUrl}
              fallbackVariant={plate.artwork}
              alt={plate.title}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close plate details"
              className="md:hidden absolute top-3 right-3 min-w-[44px] min-h-[44px] grid place-items-center rounded-full bg-black/70 border border-white/25 text-[#f7f1e5]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 text-xs text-[#8e651d] dark:text-[#c9a24d] font-medium">
                  <span>{plate.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{plate.accession}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close plate details"
                  className="hidden md:grid min-w-[40px] min-h-[40px] place-items-center rounded-full border border-[#b99550]/30 dark:border-[#c9a24d]/25 text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#1f1912] dark:hover:text-[#f5efe4]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1f1912] dark:text-[#fbf6ec] mb-1">
                {plate.title}
              </h2>
              <p className="text-xs text-[#6e604d] dark:text-[#8a94a6] mb-4">{plate.location}</p>

              <p className="text-sm text-[#3f3425] dark:text-[#cbd3e0] leading-relaxed font-light mb-5">
                {plate.description}
              </p>

              <dl className="divide-y divide-[#b99550]/20 dark:divide-[#c9a24d]/15 border-y border-[#b99550]/20 dark:border-[#c9a24d]/15 text-xs">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6e604d] dark:text-[#8a94a6]">Medium</dt>
                  <dd className="text-[#1f1912] dark:text-[#f5efe4] text-right">{plate.medium}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6e604d] dark:text-[#8a94a6]">Dimensions</dt>
                  <dd className="text-[#1f1912] dark:text-[#f5efe4] tabular-nums text-right">{plate.dimensions}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6e604d] dark:text-[#8a94a6]">Provenance</dt>
                  <dd className="text-[#1f1912] dark:text-[#f5efe4] text-right">{plate.provenance}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(plate.id)}
                className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[#9a6f21]/14 dark:bg-[#c9a24d]/18 border border-[#9a6f21] dark:border-[#e5bf6e] text-[#755112] dark:text-[#e5bf6e]'
                    : 'bg-[#9a6f21] text-[#fbf8f2] dark:bg-gradient-to-b dark:from-[#f0d69c] dark:via-[#d3ab5c] dark:to-[#b3893a] dark:text-[#120d04]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                <span>{isSaved ? 'Saved in Member Folio' : 'Save to Folio'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Global Search Modal ─────────────────────────────────────────────────────── */
interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPlate: (plate: GalleryPlate) => void;
  onSelectLoreChapter: (chapterId: string) => void;
  onNavigateEvents: () => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectPlate,
  onSelectLoreChapter,
  onNavigateEvents,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const plates = GALLERY_PLATES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
    ).slice(0, 4);

    const chapters = LORE_CHAPTERS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.excerpt.toLowerCase().includes(q) ||
        c.era.toLowerCase().includes(q)
    ).slice(0, 3);

    const events = EMBASSY_EVENTS.filter(
      (e) =>
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q)
    ).slice(0, 3);

    return { plates, chapters, events };
  }, [query]);

  if (!open) return null;

  const hasAny =
    results.plates.length > 0 ||
    results.chapters.length > 0 ||
    results.events.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search the Khmerican Embassy"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 pt-14 md:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#f7f1e5] dark:bg-[#080d18] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#b99550]/20 dark:border-[#c9a24d]/15">
          <Search className="w-4 h-4 text-[#8e651d] dark:text-[#c9a24d] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gallery plates, chronicles, or cities..."
            className="flex-1 min-h-[40px] bg-transparent text-sm text-[#1f1912] dark:text-[#f5efe4] placeholder:text-[#6e604d] dark:placeholder:text-[#6d7688] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[40px] min-h-[40px] grid place-items-center rounded-xl text-[#5c4f3d] dark:text-[#8a94a6] hover:text-[#1f1912] dark:hover:text-[#f5efe4]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65dvh] overflow-y-auto p-4 space-y-5">
          {!hasAny && (
            <p className="text-sm text-[#5c4f3d] dark:text-[#8a94a6] py-6 text-center">
              No records matched &ldquo;{query}&rdquo;. Try Angkor, Bayon, Royal Palace, or Phnom Penh.
            </p>
          )}

          {results.plates.length > 0 && (
            <div>
              <p className="text-xs font-medium text-[#8e651d] dark:text-[#c9a24d] mb-2">Gallery Plates</p>
              <div className="space-y-1.5">
                {results.plates.map((plate) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPlate(plate);
                    }}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#efe7d7] dark:hover:bg-white/[0.04] text-left transition-colors"
                  >
                    <div>
                      <div className="font-serif text-base font-semibold text-[#1f1912] dark:text-[#fbf6ec]">
                        {plate.title}
                      </div>
                      <div className="text-xs text-[#6e604d] dark:text-[#8a94a6]">
                        {plate.category} · {plate.location}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#8e651d] dark:text-[#c9a24d]">{plate.accession}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.chapters.length > 0 && (
            <div>
              <p className="text-xs font-medium text-[#8e651d] dark:text-[#c9a24d] mb-2">History &amp; Lore</p>
              <div className="space-y-1.5">
                {results.chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectLoreChapter(chapter.id);
                    }}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#efe7d7] dark:hover:bg-white/[0.04] text-left transition-colors"
                  >
                    <div>
                      <div className="font-serif text-base font-semibold text-[#1f1912] dark:text-[#fbf6ec]">
                        {chapter.title}
                      </div>
                      <div className="text-xs text-[#6e604d] dark:text-[#8a94a6]">
                        {chapter.chapterLabel} · {chapter.era}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.events.length > 0 && (
            <div>
              <p className="text-xs font-medium text-[#8e651d] dark:text-[#c9a24d] mb-2">Gatherings</p>
              <div className="space-y-1.5">
                {results.events.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateEvents();
                    }}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#efe7d7] dark:hover:bg-white/[0.04] text-left transition-colors"
                  >
                    <div>
                      <div className="font-serif text-base font-semibold text-[#1f1912] dark:text-[#fbf6ec]">
                        {ev.title}
                      </div>
                      <div className="text-xs text-[#6e604d] dark:text-[#8a94a6]">
                        {ev.city} · {ev.dateLabel}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Navigation Drawer (Mobile Menu) ─────────────────────────────────────────── */
interface MenuDrawerProps {
  open: boolean;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  activeTab: TabId;
  onClose: () => void;
  onSelectTab: (tab: TabId) => void;
  onOpenLegal: (section: 'privacy' | 'terms' | 'contact') => void;
}

export function MenuDrawer({
  open,
  theme,
  onChangeTheme,
  activeTab,
  onClose,
  onSelectTab,
  onOpenLegal,
}: MenuDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const items: { id: TabId; label: string; sub: string }[] = [
    { id: 'home', label: 'Embassy Home', sub: 'Overview & highlights' },
    { id: 'gallery', label: 'Heritage Gallery', sub: '8 archival plates' },
    { id: 'lore', label: 'History & Lore', sub: 'Four-chapter chronicle' },
    { id: 'events', label: 'Salons & Gatherings', sub: 'Washington & Phnom Penh' },
    { id: 'me', label: 'Member Pass', sub: 'Credentials & saved folio' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Embassy Directory"
      className="fixed inset-0 z-50 flex bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-[84%] max-w-xs h-full bg-[#f7f1e5] dark:bg-[#060a12] border-r border-[#b99550]/30 dark:border-[#c9a24d]/20 p-5 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#b99550]/25 dark:border-[#c9a24d]/15">
            <div className="flex items-center gap-2.5">
              <EmbassyEmblem className="w-9 h-8 shrink-0 text-[#9a6f21] dark:text-[#e5bf6e]" />
              <div>
                <p className="font-serif text-lg font-semibold text-[#1f1912] dark:text-[#f5efe4] leading-tight">
                  Khmerican Embassy
                </p>
                <p className="text-[11px] text-[#8e651d] dark:text-[#c9a24d]">Members · By Invitation</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl text-[#5c4f3d] dark:text-[#8a94a6] hover:text-[#1f1912] dark:hover:text-[#f5efe4]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="py-5 space-y-1.5">
            {items.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    active
                      ? 'bg-[#9a6f21]/12 dark:bg-[#c9a24d]/14 border border-[#9a6f21]/40 dark:border-[#c9a24d]/35'
                      : 'hover:bg-[#efe7d7] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    className={`font-serif text-lg font-semibold ${
                      active ? 'text-[#8e651d] dark:text-[#e5bf6e]' : 'text-[#1f1912] dark:text-[#f5efe4]'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="text-xs text-[#6e604d] dark:text-[#8a94a6]">{item.sub}</div>
                </button>
              );
            })}
          </nav>

          {/* Theme Switch inside Drawer */}
          <div className="pt-2">
            <p className="text-xs font-medium text-[#6e604d] dark:text-[#8a94a6] mb-2">
              Portal Theme
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl border text-xs font-medium transition-colors ${
                  theme === 'light'
                    ? 'bg-[#9a6f21] border-[#9a6f21] text-[#fbf8f2]'
                    : 'border-[#b99550]/30 dark:border-[#c9a24d]/25 text-[#5c4f3d] dark:text-[#a8b2c2]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Ivory</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl border text-xs font-medium transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#c9a24d] border-[#c9a24d] text-[#06090f] font-semibold'
                    : 'border-[#b99550]/30 dark:border-[#c9a24d]/25 text-[#5c4f3d] dark:text-[#a8b2c2]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Obsidian</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#b99550]/25 dark:border-[#c9a24d]/15 space-y-2">
          <div className="flex items-center gap-4 text-xs text-[#5c4f3d] dark:text-[#8a94a6]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLegal('privacy');
              }}
              className="min-h-[44px] hover:text-[#8e651d] dark:hover:text-[#e5bf6e]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLegal('terms');
              }}
              className="min-h-[44px] hover:text-[#8e651d] dark:hover:text-[#e5bf6e]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLegal('contact');
              }}
              className="min-h-[44px] hover:text-[#8e651d] dark:hover:text-[#e5bf6e]"
            >
              Contact
            </button>
          </div>
          <p className="text-[11px] text-[#6e604d] dark:text-[#6d7688]">
            Washington, D.C. · Phnom Penh
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Legal / Contact Sheet ───────────────────────────────────────────────────── */
interface LegalModalProps {
  section: 'privacy' | 'terms' | 'contact' | null;
  onClose: () => void;
}

const LEGAL_COPY: Record<
  'privacy' | 'terms' | 'contact',
  { title: string; body: string[]; detail: string }
> = {
  privacy: {
    title: 'Member Privacy Charter',
    body: [
      'The Khmerican Embassy Member Portal stores your saved gallery folio, gathering reservations, theme preference, and pass details locally on your device.',
      'We never sell, broker, or expose member directories to external parties.',
    ],
    detail: 'Charter Reference · Privacy Protocol MMXXVI',
  },
  terms: {
    title: 'Fellowship & Portal Terms',
    body: [
      'Access to seasonal salons and archival reproductions is extended by invitation and maintained through mutual respect for fellow members.',
      'Archival essays and plates may be cited for scholarly and family study with attribution to the Khmerican Embassy.',
    ],
    detail: 'Charter Reference · Fellowship Stewardship',
  },
  contact: {
    title: 'Chancery & Inquiries',
    body: [
      'For archival donations, oral history submissions, or salon seating inquiries in Washington, D.C. and Phnom Penh, reach our curatorial desk.',
      'Chancery Desk · chancery@khmericanembassy.org · Dupont Circle, Washington, D.C. & Daun Penh, Phnom Penh.',
    ],
    detail: 'Hours · Tuesday – Saturday, 10:00 – 18:00',
  },
};

export function LegalModal({ section, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!section) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, onClose]);

  if (!section) return null;
  const content = LEGAL_COPY[section];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/75 backdrop-blur-sm p-0 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl md:rounded-2xl border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#f7f1e5] dark:bg-[#080d18] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1f1912] dark:text-[#fbf6ec]">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-[40px] min-h-[40px] grid place-items-center rounded-full border border-[#b99550]/30 dark:border-[#c9a24d]/25 text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#1f1912] dark:hover:text-[#f5efe4]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3 text-sm text-[#3f3425] dark:text-[#b8c1d0] leading-relaxed font-light mb-5">
          {content.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <p className="text-xs text-[#8e651d] dark:text-[#c9a24d] pt-3 border-t border-[#b99550]/20 dark:border-[#c9a24d]/15">
          {content.detail}
        </p>
      </div>
    </div>
  );
}
