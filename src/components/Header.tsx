import { Menu, Search } from 'lucide-react';
import type { TabId } from '../data/portalData';
import { EmbassyEmblem } from './ArtworkSvg';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
}

const DESKTOP_NAV: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'lore', label: 'History & Lore' },
  { id: 'events', label: 'Events' },
  { id: 'me', label: 'Member Pass' },
];

export function Header({
  activeTab,
  onSelectTab,
  onOpenMenu,
  onOpenSearch,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#b99550]/25 dark:border-[#c9a24d]/20 bg-[#f7f1e5]/92 dark:bg-[#06090f]/92 backdrop-blur-xl transition-colors duration-200">
      {/* Mobile Header (< md) */}
      <div className="flex md:hidden items-center justify-between gap-2 px-3 py-1.5 min-h-[54px]">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 min-h-[44px] px-1 text-left focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded-lg min-w-0"
        >
          <EmbassyEmblem className="w-9 h-8 shrink-0 text-[#9a6f21] dark:text-[#e5bf6e]" />
          <span className="font-serif text-[18px] font-semibold tracking-wide text-[#2a1f12] dark:text-[#f5efe4] whitespace-nowrap truncate">
            Khmerican Embassy
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search archive and events"
            className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl text-[#8e651d] dark:text-[#e5bf6e] hover:bg-[#9a6f21]/10 dark:hover:bg-white/[0.05] transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl text-[#8e651d] dark:text-[#e5bf6e] hover:bg-[#9a6f21]/10 dark:hover:bg-white/[0.05] transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Desktop 3-Zone Header (>= md) */}
      <div className="hidden md:flex items-center justify-between gap-8 max-w-6xl mx-auto px-6 h-16">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded-lg py-1"
        >
          <EmbassyEmblem className="w-10 h-8 shrink-0 text-[#9a6f21] dark:text-[#e5bf6e]" />
          <span className="font-serif text-xl font-semibold tracking-wide text-[#2a1f12] dark:text-[#f5efe4] whitespace-nowrap shrink-0">
            Khmerican Embassy
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Text Nav Links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-7">
          {DESKTOP_NAV.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded ${
                  isActive
                    ? 'text-[#8e651d] dark:text-[#e5bf6e]'
                    : 'text-[#5c4f3d] hover:text-[#1f1912] dark:text-[#a8b2c2] dark:hover:text-[#f5efe4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#9a6f21] dark:via-[#e5bf6e] to-transparent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full border border-[#9a6f21]/35 dark:border-[#c9a24d]/35 bg-[#efe7d7]/70 dark:bg-white/[0.04] text-xs font-medium tracking-wide text-[#2a1f12] dark:text-[#f5efe4] hover:border-[#8e651d] dark:hover:border-[#e5bf6e] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
          >
            <Search className="w-3.5 h-3.5 text-[#8e651d] dark:text-[#e5bf6e]" strokeWidth={1.75} />
            <span>Search</span>
          </button>
        </div>
      </div>
    </header>
  );
}
