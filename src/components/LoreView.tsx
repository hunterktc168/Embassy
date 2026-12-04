import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { LORE_CHAPTERS } from '../data/portalData';
import { HeritageMedia } from './ArtworkSvg';

interface LoreViewProps {
  initialChapterId?: string;
}

export function LoreView({ initialChapterId }: LoreViewProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialChapterId || LORE_CHAPTERS[0].id
  );

  const activeIndex = Math.max(
    0,
    LORE_CHAPTERS.findIndex((c) => c.id === selectedId)
  );
  const activeChapter = LORE_CHAPTERS[activeIndex];
  const progressPct = Math.round(((activeIndex + 1) / LORE_CHAPTERS.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-7 md:py-10">
      <div className="mb-6 md:mb-8">
        <div className="flex items-center justify-between gap-4 mb-2">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#8e651d] dark:text-[#e5bf6e]">
            <BookOpen className="w-4 h-4" />
            <span>The Embassy Chronicle · Oral &amp; Archival Record</span>
          </div>
          <span className="text-xs text-[#6e604d] dark:text-[#8a94a6] tabular-nums">
            {activeIndex + 1} / {LORE_CHAPTERS.length}
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1f1912] dark:text-[#f5efe4] text-balance">
          History &amp; Lore
        </h1>
        <div className="mt-4 h-1 w-full bg-[#b99550]/20 dark:bg-[#c9a24d]/15 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#9a6f21] dark:bg-gradient-to-r dark:from-[#c9a24d] dark:to-[#e5bf6e] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Mobile chapter switcher */}
      <div
        role="tablist"
        aria-label="Select chronicle chapter"
        className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar"
      >
        {LORE_CHAPTERS.map((chapter) => {
          const active = chapter.id === activeChapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(chapter.id)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                active
                  ? 'bg-[#9a6f21] text-[#fbf8f2] dark:bg-[#c9a24d] dark:text-[#06090f] font-semibold'
                  : 'border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#efe7d7]/70 dark:bg-white/[0.03] text-[#5c4f3d] dark:text-[#a8b2c2]'
              }`}
            >
              {chapter.chapterLabel} · {chapter.era}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Desktop Chapter Sidebar */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col gap-2.5 sticky top-24">
          {LORE_CHAPTERS.map((chapter) => {
            const active = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedId(chapter.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                  active
                    ? 'border-[#9a6f21] dark:border-[#e5bf6e]/60 bg-[#efe7d7] dark:bg-[#0e1728]'
                    : 'border-[#b99550]/25 dark:border-[#c9a24d]/18 bg-[#fbf8f2]/70 dark:bg-[#0b111c]/60 hover:border-[#9a6f21]/60 dark:hover:border-[#c9a24d]/40'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-[#8e651d] dark:text-[#e5bf6e] mb-1">
                  <span>{chapter.chapterLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#6e604d] dark:text-[#8a94a6]">{chapter.era}</span>
                </div>
                <div className="font-serif text-lg font-semibold text-[#1f1912] dark:text-[#fbf6ec] leading-snug">
                  {chapter.title}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Main Reading Column */}
        <article className="lg:col-span-8 max-w-2xl">
          <div className="rounded-2xl overflow-hidden border border-[#b99550]/30 dark:border-[#c9a24d]/25 bg-[#efe7d7] dark:bg-[#0b111c] mb-7 shadow-sm">
            <div className="relative h-52 sm:h-64 overflow-hidden">
              <HeritageMedia
                imageUrl={activeChapter.imageUrl}
                fallbackVariant={activeChapter.artwork}
                alt={activeChapter.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#f0d69c] mb-1.5">
                  <span>{activeChapter.chapterLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeChapter.era}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#d5dce6]">{activeChapter.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#fbf6ec] text-balance">
                  {activeChapter.title}
                </h2>
              </div>
            </div>
          </div>

          <div className="space-y-5 text-[15px] sm:text-base leading-[1.82] text-[#352b1e] dark:text-[#d0d7e3] font-light">
            {activeChapter.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#9a6f21] dark:first-letter:text-[#e5bf6e] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>

          <blockquote className="my-8 py-6 border-y border-[#b99550]/35 dark:border-[#c9a24d]/25 text-center px-4">
            <p className="font-serif italic text-xl sm:text-2xl text-[#755112] dark:text-[#f3dc9f] leading-relaxed text-balance">
              &ldquo;{activeChapter.pullQuote}&rdquo;
            </p>
          </blockquote>

          <p className="text-xs text-[#6e604d] dark:text-[#8a94a6] leading-relaxed pb-6 border-b border-[#b99550]/25 dark:border-[#c9a24d]/15">
            {activeChapter.footnote}
          </p>

          <div className="flex items-center justify-between gap-4 pt-6">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setSelectedId(LORE_CHAPTERS[activeIndex - 1].id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[#b99550]/40 dark:border-[#c9a24d]/30 text-xs font-medium text-[#2a1f12] dark:text-[#f5efe4] disabled:opacity-35 disabled:pointer-events-none hover:border-[#9a6f21] dark:hover:border-[#e5bf6e] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={activeIndex === LORE_CHAPTERS.length - 1}
              onClick={() => setSelectedId(LORE_CHAPTERS[activeIndex + 1].id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#9a6f21]/12 dark:bg-[#c9a24d]/15 border border-[#9a6f21]/45 dark:border-[#c9a24d]/45 text-xs font-medium text-[#755112] dark:text-[#e5bf6e] disabled:opacity-35 disabled:pointer-events-none hover:bg-[#9a6f21]/20 dark:hover:bg-[#c9a24d]/25 transition-colors"
            >
              <span>Next Chapter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
