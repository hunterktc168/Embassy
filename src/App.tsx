import { useEffect, useState } from 'react';
import {
  DEFAULT_MEMBER,
  type GalleryPlate,
  type MemberProfile,
  type TabId,
  type ThemeMode,
} from './data/portalData';
import { Header } from './components/Header';
import { BottomTabBar } from './components/BottomTabBar';
import { HomeView } from './components/HomeView';
import { GalleryView } from './components/GalleryView';
import { LoreView } from './components/LoreView';
import { EventsView } from './components/EventsView';
import { MemberView } from './components/MemberView';
import {
  LegalModal,
  MenuDrawer,
  PlateDetailModal,
  SearchModal,
} from './components/Modals';

const STORAGE_KEYS = {
  savedPlates: 'ke_saved_plates_v1',
  rsvps: 'ke_rsvps_v1',
  member: 'ke_member_v1',
  theme: 'ke_theme_v1',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readJsonStorage<ThemeMode>(STORAGE_KEYS.theme, 'light')
  );
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [loreChapterId, setLoreChapterId] = useState<string | undefined>(undefined);
  const [selectedPlate, setSelectedPlate] = useState<GalleryPlate | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalSection, setLegalSection] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  const [savedPlateIds, setSavedPlateIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.savedPlates, ['angkor-dawn', 'apsara-gold'])
  );
  const [rsvpIds, setRsvpIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.rsvps, ['dc-solstice-salon'])
  );
  const [member, setMember] = useState<MemberProfile>(() =>
    readJsonStorage<MemberProfile>(STORAGE_KEYS.member, DEFAULT_MEMBER)
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedPlates, JSON.stringify(savedPlateIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPlateIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.rsvps, JSON.stringify(rsvpIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [rsvpIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.member, JSON.stringify(member));
    } catch {
      // Ignore storage quota errors
    }
  }, [member]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSavePlate = (plateId: string) => {
    setSavedPlateIds((prev) =>
      prev.includes(plateId) ? prev.filter((id) => id !== plateId) : [...prev, plateId]
    );
  };

  const handleToggleRsvp = (eventId: string) => {
    setRsvpIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const handleOpenLoreChapter = (chapterId: string) => {
    setLoreChapterId(chapterId);
    handleSelectTab('lore');
  };

  return (
    <div className="min-h-dvh bg-[#f7f1e5] text-[#1f1912] dark:bg-[#06090f] dark:text-[#f5efe4] flex flex-col transition-colors duration-200">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <HomeView
            theme={theme}
            onChangeTheme={setTheme}
            onNavigate={handleSelectTab}
            onSelectPlate={setSelectedPlate}
            onOpenLegal={setLegalSection}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryView
            savedPlateIds={savedPlateIds}
            onToggleSave={handleToggleSavePlate}
            onSelectPlate={setSelectedPlate}
          />
        )}

        {activeTab === 'lore' && <LoreView initialChapterId={loreChapterId} />}

        {activeTab === 'events' && (
          <EventsView rsvpIds={rsvpIds} onToggleRsvp={handleToggleRsvp} />
        )}

        {activeTab === 'me' && (
          <MemberView
            theme={theme}
            onChangeTheme={setTheme}
            member={member}
            onUpdateMember={setMember}
            savedPlateIds={savedPlateIds}
            rsvpIds={rsvpIds}
            onSelectPlate={setSelectedPlate}
            onToggleRsvp={handleToggleRsvp}
            onNavigate={handleSelectTab}
          />
        )}
      </main>

      <BottomTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />

      <PlateDetailModal
        plate={selectedPlate}
        isSaved={selectedPlate ? savedPlateIds.includes(selectedPlate.id) : false}
        onToggleSave={handleToggleSavePlate}
        onClose={() => setSelectedPlate(null)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPlate={setSelectedPlate}
        onSelectLoreChapter={handleOpenLoreChapter}
        onNavigateEvents={() => handleSelectTab('events')}
      />

      <MenuDrawer
        open={menuOpen}
        theme={theme}
        onChangeTheme={setTheme}
        activeTab={activeTab}
        onClose={() => setMenuOpen(false)}
        onSelectTab={handleSelectTab}
        onOpenLegal={setLegalSection}
      />

      <LegalModal section={legalSection} onClose={() => setLegalSection(null)} />
    </div>
  );
}
