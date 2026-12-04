import { useState } from 'react';
import { Check, Edit3, Moon, ShieldCheck, Sun } from 'lucide-react';
import {
  EMBASSY_EVENTS,
  GALLERY_PLATES,
  type GalleryPlate,
  type MemberProfile,
  type TabId,
  type ThemeMode,
} from '../data/portalData';
import { EmbassyEmblem, HeritageMedia } from './ArtworkSvg';

interface MemberViewProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  member: MemberProfile;
  onUpdateMember: (updated: MemberProfile) => void;
  savedPlateIds: string[];
  rsvpIds: string[];
  onSelectPlate: (plate: GalleryPlate) => void;
  onToggleRsvp: (eventId: string) => void;
  onNavigate: (tab: TabId) => void;
}

export function MemberView({
  theme,
  onChangeTheme,
  member,
  onUpdateMember,
  savedPlateIds,
  rsvpIds,
  onSelectPlate,
  onToggleRsvp,
  onNavigate,
}: MemberViewProps) {
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(member.name);
  const [chapterInput, setChapterInput] = useState(member.chapter);
  const [sealVerified, setSealVerified] = useState(false);

  const savedPlates = GALLERY_PLATES.filter((p) => savedPlateIds.includes(p.id));
  const reservedEvents = EMBASSY_EVENTS.filter((e) => rsvpIds.includes(e.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim() || member.name;
    const trimmedChapter = chapterInput.trim() || member.chapter;
    onUpdateMember({
      ...member,
      name: trimmedName,
      chapter: trimmedChapter,
    });
    setEditing(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-7 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6 md:mb-8">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#8e651d] dark:text-[#e5bf6e] mb-2">
            Credentials &amp; Archive Folio
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1f1912] dark:text-[#f5efe4]">
            Member Pass
          </h1>
        </div>

        {/* Appearance Preference */}
        <div
          role="group"
          aria-label="Portal theme preference"
          className="inline-flex items-center gap-1 p-1 rounded-full border border-[#b99550]/35 dark:border-[#c9a24d]/30 bg-[#efe7d7] dark:bg-[#0b111c]"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              theme === 'light'
                ? 'bg-[#9a6f21] text-[#fbf8f2]'
                : 'text-[#5c4f3d] dark:text-[#a8b2c2]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Ivory</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              theme === 'dark'
                ? 'bg-[#c9a24d] text-[#06090f] font-semibold'
                : 'text-[#5c4f3d] dark:text-[#a8b2c2]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Obsidian</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Digital Member Pass Card */}
        <section className="lg:col-span-5">
          <div className="relative rounded-2xl border border-[#b99550]/45 dark:border-[#c9a24d]/35 bg-gradient-to-br from-[#fbf8f2] via-[#f2ead9] to-[#e9dec7] dark:from-[#0f192d] dark:via-[#09101d] dark:to-[#05080f] p-6 shadow-md dark:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.95)] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-[#b99550]/25 dark:border-[#c9a24d]/15 rounded-lg"
            />
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <EmbassyEmblem className="w-11 h-9 shrink-0 text-[#9a6f21] dark:text-[#e5bf6e]" />
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1f1912] dark:text-[#f5efe4]">
                      Khmerican Embassy
                    </p>
                    <p className="text-xs text-[#8e651d] dark:text-[#c9a24d]">{member.standing}</p>
                  </div>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#755112] dark:text-[#e5bf6e]">
                  {member.memberId}
                </span>
              </div>

              {editing ? (
                <form onSubmit={handleSaveProfile} className="space-y-3 mb-4">
                  <div>
                    <label htmlFor="member-name" className="block text-xs text-[#5c4f3d] dark:text-[#a8b2c2] mb-1">
                      Member Name
                    </label>
                    <input
                      id="member-name"
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#fbf8f2] dark:bg-[#05080f] border border-[#b99550]/45 dark:border-[#c9a24d]/35 text-sm text-[#1f1912] dark:text-[#f5efe4] focus:outline-none focus:border-[#9a6f21] dark:focus:border-[#e5bf6e]"
                    />
                  </div>
                  <div>
                    <label htmlFor="member-chapter" className="block text-xs text-[#5c4f3d] dark:text-[#a8b2c2] mb-1">
                      Home Chapter
                    </label>
                    <input
                      id="member-chapter"
                      type="text"
                      value={chapterInput}
                      onChange={(e) => setChapterInput(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#fbf8f2] dark:bg-[#05080f] border border-[#b99550]/45 dark:border-[#c9a24d]/35 text-sm text-[#1f1912] dark:text-[#f5efe4] focus:outline-none focus:border-[#9a6f21] dark:focus:border-[#e5bf6e]"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 py-2 rounded-full bg-[#9a6f21] dark:bg-[#c9a24d] text-[#fbf8f2] dark:text-[#06090f] text-xs font-semibold"
                    >
                      Save Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNameInput(member.name);
                        setChapterInput(member.chapter);
                        setEditing(false);
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-full border border-[#b99550]/35 dark:border-[#c9a24d]/25 text-xs text-[#5c4f3d] dark:text-[#a8b2c2]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mb-6">
                  <h2 className="font-serif text-3xl font-semibold text-[#1f1912] dark:text-[#fbf6ec] mb-1">
                    {member.name}
                  </h2>
                  <p className="text-xs text-[#4a3e2e] dark:text-[#b8c1d0] mb-3">{member.title}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e604d] dark:text-[#8a94a6]">
                    <span>{member.chapter}</span>
                    <span aria-hidden="true">·</span>
                    <span>Fellow since {member.sinceYear}</span>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#b99550]/25 dark:border-[#c9a24d]/15 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSealVerified((prev) => !prev)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                    sealVerified
                      ? 'bg-[#9a6f21]/14 dark:bg-[#c9a24d]/18 border border-[#9a6f21] dark:border-[#e5bf6e] text-[#755112] dark:text-[#e5bf6e]'
                      : 'border border-[#b99550]/45 dark:border-[#c9a24d]/30 bg-white/60 dark:bg-white/[0.03] text-[#1f1912] dark:text-[#f5efe4] hover:border-[#9a6f21] dark:hover:border-[#e5bf6e]'
                  }`}
                >
                  {sealVerified ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Door Seal Active</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#9a6f21] dark:text-[#c9a24d]" />
                      <span>Present Member Seal</span>
                    </>
                  )}
                </button>

                {!editing && (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full text-xs text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#8e651d] dark:hover:text-[#e5bf6e] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>

              {sealVerified && (
                <div className="mt-4 pt-4 border-t border-[#b99550]/25 dark:border-[#c9a24d]/15 flex items-center justify-between text-xs text-[#755112] dark:text-[#e5bf6e]">
                  <span>Admit Bearer &amp; One Guest · Washington &amp; Phnom Penh</span>
                  <span className="font-mono tabular-nums">{member.memberId}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Saved Plates & Confirmed Gatherings */}
        <section className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1f1912] dark:text-[#f5efe4]">
                Reserved Gatherings
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="min-h-[44px] px-2 text-xs font-medium text-[#8e651d] dark:text-[#e5bf6e] hover:underline"
              >
                Browse Salons
              </button>
            </div>

            {reservedEvents.length === 0 ? (
              <div className="rounded-2xl border border-[#b99550]/25 dark:border-[#c9a24d]/18 bg-[#fbf8f2] dark:bg-[#080d18] p-5 text-sm text-[#5c4f3d] dark:text-[#8a94a6]">
                You have no upcoming seat reservations yet. Explore seasonal salons in Washington, D.C., Phnom Penh, Long Beach, and Lowell.
              </div>
            ) : (
              <div className="space-y-3">
                {reservedEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-2xl border border-[#b99550]/30 dark:border-[#c9a24d]/20 bg-[#fbf8f2] dark:bg-[#080d18] p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-[#8e651d] dark:text-[#c9a24d] tabular-nums mb-0.5">
                        {ev.dateLabel} · {ev.city}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#1f1912] dark:text-[#fbf6ec]">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-[#5c4f3d] dark:text-[#8a94a6]">{ev.venue}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleRsvp(ev.id)}
                      className="min-h-[44px] px-4 py-2 rounded-full border border-[#b99550]/40 dark:border-[#c9a24d]/30 text-xs text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#1f1912] dark:hover:text-[#f5efe4] transition-colors"
                    >
                      Release Seat
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1f1912] dark:text-[#f5efe4]">
                Saved Plates ({savedPlates.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="min-h-[44px] px-2 text-xs font-medium text-[#8e651d] dark:text-[#e5bf6e] hover:underline"
              >
                Open Gallery
              </button>
            </div>

            {savedPlates.length === 0 ? (
              <div className="rounded-2xl border border-[#b99550]/25 dark:border-[#c9a24d]/18 bg-[#fbf8f2] dark:bg-[#080d18] p-5 text-sm text-[#5c4f3d] dark:text-[#8a94a6]">
                No plates bookmarked yet. Tap the bookmark icon on any plate in the Gallery to keep it in your personal folio.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {savedPlates.map((plate) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => onSelectPlate(plate)}
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#b99550]/35 dark:border-[#c9a24d]/22 bg-[#efe7d7] dark:bg-[#0b1322] text-left focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e]"
                  >
                    <HeritageMedia
                      imageUrl={plate.imageUrl}
                      fallbackVariant={plate.artwork}
                      alt={plate.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 pt-8 pb-3 px-3 bg-gradient-to-t from-black/85 via-black/55 to-transparent">
                      <span className="block text-[11px] text-[#e5bf6e]">{plate.category}</span>
                      <span className="font-serif text-base font-semibold text-[#fbf6ec]">
                        {plate.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
