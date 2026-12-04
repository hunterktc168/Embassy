import { useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import {
  GALLERY_PLATES,
  type GalleryCategory,
  type GalleryPlate,
  type GalleryRegion,
} from '../data/portalData';
import { HeritageMedia, LotusGlyph } from './ArtworkSvg';

interface GalleryViewProps {
  savedPlateIds: string[];
  onToggleSave: (id: string) => void;
  onSelectPlate: (plate: GalleryPlate) => void;
}

const REGIONS: ('All' | GalleryRegion)[] = ['All', 'United States', 'Cambodia'];

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Architecture',
  'Civic',
  'Craft',
  'Fellowship',
];

export function GalleryView({
  savedPlateIds,
  onToggleSave,
  onSelectPlate,
}: GalleryViewProps) {
  const [activeRegion, setActiveRegion] = useState<'All' | GalleryRegion>('All');
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');

  const filteredPlates = useMemo(() => {
    return GALLERY_PLATES.filter((plate) => {
      const regionMatch = activeRegion === 'All' || plate.region === activeRegion;
      const categoryMatch = activeCategory === 'All' || plate.category === activeCategory;
      return regionMatch && categoryMatch;
    });
  }, [activeRegion, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-7 md:py-10">
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#8e651d] dark:text-[#e5bf6e] mb-2">
          <LotusGlyph className="w-5 h-4" />
          <span>Curated Exhibition · 4 United States &amp; 4 Cambodia Plates</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1f1912] dark:text-[#f5efe4] text-balance mb-2">
          The Heritage Gallery
        </h1>
        <p className="text-sm text-[#5c4f3d] dark:text-[#a8b2c2] max-w-xl leading-relaxed font-light">
          Architectural landmarks, civic monuments, and community portraits honoring both the United States and Cambodia.
        </p>
      </div>

      {/* Region + Category filter bars */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="Filter gallery by nation"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {REGIONS.map((region) => {
            const isSelected = activeRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRegion(region)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                  isSelected
                    ? 'bg-[#9a6f21] text-[#fbf8f2] dark:bg-[#c9a24d] dark:text-[#06090f] font-semibold'
                    : 'border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#efe7d7]/70 dark:bg-white/[0.03] text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#1f1912] dark:hover:text-[#f5efe4]'
                }`}
              >
                {region === 'All' ? 'All Nations' : region}
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                  isSelected
                    ? 'border border-[#9a6f21] dark:border-[#e5bf6e] bg-[#9a6f21]/14 dark:bg-[#c9a24d]/15 text-[#755112] dark:text-[#e5bf6e] font-semibold'
                    : 'border border-transparent text-[#6e604d] dark:text-[#8a94a6] hover:text-[#1f1912] dark:hover:text-[#f5efe4]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty state if combination has 0 items */}
      {filteredPlates.length === 0 ? (
        <div className="rounded-2xl border border-[#b99550]/30 dark:border-[#c9a24d]/22 bg-[#fbf8f2] dark:bg-[#0b111c] p-8 text-center">
          <p className="text-sm text-[#5c4f3d] dark:text-[#a8b2c2] mb-3">
            No plates match both {activeRegion} and {activeCategory}.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveRegion('All');
              setActiveCategory('All');
            }}
            className="min-h-[44px] px-4 py-2 rounded-full border border-[#9a6f21] dark:border-[#c9a24d] text-xs font-medium text-[#755112] dark:text-[#e5bf6e]"
          >
            Show All Plates
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
          {filteredPlates.map((plate) => {
            const isSaved = savedPlateIds.includes(plate.id);
            return (
              <article
                key={plate.id}
                className="group relative rounded-2xl overflow-hidden border border-[#b99550]/30 dark:border-[#c9a24d]/22 bg-[#fbf8f2] dark:bg-[#0b111c] shadow-sm transition-colors duration-200 hover:border-[#9a6f21] dark:hover:border-[#e5bf6e]/55 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlate(plate)}
                  className="relative aspect-[4/3] sm:aspect-[3/4] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
                >
                  <HeritageMedia
                    imageUrl={plate.imageUrl}
                    fallbackVariant={plate.artwork}
                    alt={plate.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(plate.id)}
                  aria-label={isSaved ? `Remove ${plate.title} from saved plates` : `Save ${plate.title}`}
                  aria-pressed={isSaved}
                  className={`absolute top-2.5 right-2.5 min-w-[40px] min-h-[40px] grid place-items-center rounded-xl border backdrop-blur-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e5bf6e] ${
                    isSaved
                      ? 'bg-[#9a6f21] dark:bg-[#c9a24d] border-[#f0d69c] text-[#fbf8f2] dark:text-[#06090f]'
                      : 'bg-black/55 border-white/25 text-[#f7f1e5] hover:bg-black/75'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={1.7} />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectPlate(plate)}
                  className="p-3.5 text-left flex-1 flex flex-col justify-between gap-1 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#8e651d] dark:text-[#c9a24d] font-medium mb-1">
                      <span>{plate.region}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6e604d] dark:text-[#8a94a6]">{plate.category}</span>
                    </div>
                    <h2 className="font-serif text-lg font-semibold text-[#1f1912] dark:text-[#fbf6ec] leading-snug">
                      {plate.title}
                    </h2>
                  </div>
                  <p className="text-xs text-[#5c4f3d] dark:text-[#8a94a6] line-clamp-2 font-light">
                    {plate.subtitle}
                  </p>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
