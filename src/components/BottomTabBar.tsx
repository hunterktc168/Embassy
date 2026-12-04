import { BookOpen, Calendar, Home, Image, User } from 'lucide-react';
import type { TabId } from '../data/portalData';

interface BottomTabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'gallery', label: 'Gallery', Icon: Image },
  { id: 'lore', label: 'Lore', Icon: BookOpen },
  { id: 'events', label: 'Events', Icon: Calendar },
  { id: 'me', label: 'Me', Icon: User },
];

export function BottomTabBar({ activeTab, onSelectTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[#b99550]/25 dark:border-[#c9a24d]/20 bg-[#f7f1e5]/95 dark:bg-[#05080f]/95 backdrop-blur-xl pb-safe shadow-[0_-14px_36px_-20px_rgba(31,25,18,0.22)] dark:shadow-[0_-18px_40px_-20px_rgba(0,0,0,0.95)] transition-colors duration-200"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto px-1 pt-1">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] py-1 px-1 transition-colors duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] rounded-lg ${
                isActive
                  ? 'text-[#9a6f21] dark:text-[#e5bf6e]'
                  : 'text-[#6e604d] hover:text-[#2a1f12] dark:text-[#738096] dark:hover:text-[#b4bfd0]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#9a6f21] dark:via-[#e5bf6e] to-transparent"
                />
              )}
              <Icon
                className="w-[19px] h-[19px]"
                strokeWidth={isActive ? 1.95 : 1.5}
              />
              <span className="text-[10px] font-medium tracking-wide whitespace-nowrap shrink-0">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
