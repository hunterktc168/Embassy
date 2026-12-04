import { useMemo, useState } from 'react';
import { Calendar, Check, MapPin } from 'lucide-react';
import { EMBASSY_EVENTS } from '../data/portalData';

interface EventsViewProps {
  rsvpIds: string[];
  onToggleRsvp: (eventId: string) => void;
}

const CITY_FILTERS = ['All Cities', 'Washington, D.C.', 'Phnom Penh', 'Long Beach', 'Lowell'] as const;

export function EventsView({ rsvpIds, onToggleRsvp }: EventsViewProps) {
  const [cityFilter, setCityFilter] = useState<(typeof CITY_FILTERS)[number]>('All Cities');

  const events = useMemo(() => {
    if (cityFilter === 'All Cities') return EMBASSY_EVENTS;
    return EMBASSY_EVENTS.filter((e) => e.city === cityFilter);
  }, [cityFilter]);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-7 md:py-10">
      <div className="mb-6 md:mb-8">
        <p className="text-xs font-medium tracking-wider text-[#8e651d] dark:text-[#e5bf6e] mb-2">
          Season MMXXVI — MMXXVII · Member Gatherings
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1f1912] dark:text-[#f5efe4] text-balance mb-2">
          Salons &amp; Gatherings
        </h1>
        <p className="text-sm text-[#5c4f3d] dark:text-[#a8b2c2] max-w-xl leading-relaxed font-light">
          Intimate suppers, archival previews, and cultural evenings hosted across Washington, D.C., Phnom Penh, Long Beach, and Lowell.
        </p>
      </div>

      {/* City filter tabs */}
      <div
        role="tablist"
        aria-label="Filter gatherings by city"
        className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar"
      >
        {CITY_FILTERS.map((city) => {
          const active = cityFilter === city;
          return (
            <button
              key={city}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCityFilter(city)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                active
                  ? 'bg-[#9a6f21] text-[#fbf8f2] dark:bg-[#c9a24d] dark:text-[#06090f] font-semibold'
                  : 'border border-[#b99550]/35 dark:border-[#c9a24d]/25 bg-[#efe7d7]/70 dark:bg-white/[0.03] text-[#5c4f3d] dark:text-[#a8b2c2] hover:text-[#1f1912] dark:hover:text-[#f5efe4]'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {events.map((event) => {
          const isReserved = rsvpIds.includes(event.id);
          const remaining = Math.max(0, event.seatsRemaining - (isReserved ? 1 : 0));

          return (
            <article
              key={event.id}
              className="rounded-2xl border border-[#b99550]/30 dark:border-[#c9a24d]/22 bg-[#fbf8f2] dark:bg-gradient-to-b dark:from-[#0b1322] dark:to-[#080d18] p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#8e651d] dark:text-[#c9a24d] font-medium mb-2">
                  <span>{event.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#755112] dark:text-[#e5bf6e]">{event.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#6e604d] dark:text-[#8a94a6]">{event.timeLabel}</span>
                </div>

                <h2 className="font-serif text-2xl font-semibold text-[#1f1912] dark:text-[#fbf6ec] mb-2">
                  {event.title}
                </h2>

                <div className="flex items-start gap-2 text-xs text-[#5c4f3d] dark:text-[#a8b2c2] mb-3.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9a6f21] dark:text-[#c9a24d] shrink-0 mt-0.5" />
                  <span>
                    {event.city} — {event.venue}
                  </span>
                </div>

                <p className="text-[13px] sm:text-sm text-[#4a3e2e] dark:text-[#b8c1d0] leading-relaxed font-light">
                  {event.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#b99550]/20 dark:border-[#c9a24d]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col text-xs">
                  <span className="text-[#1f1912] dark:text-[#f5efe4] tabular-nums font-medium">
                    {remaining} seats remaining
                  </span>
                  <span className="text-[#6e604d] dark:text-[#8a94a6]">{event.dressCode}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleRsvp(event.id)}
                  aria-pressed={isReserved}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-150 active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#9a6f21] dark:focus-visible:outline-[#e5bf6e] ${
                    isReserved
                      ? 'bg-[#9a6f21]/14 dark:bg-[#c9a24d]/15 border border-[#9a6f21] dark:border-[#e5bf6e] text-[#755112] dark:text-[#e5bf6e]'
                      : 'bg-[#9a6f21] text-[#fbf8f2] dark:bg-gradient-to-b dark:from-[#f0d69c] dark:via-[#d3ab5c] dark:to-[#b3893a] dark:text-[#120d04]'
                  }`}
                >
                  {isReserved ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span>Seat Reserved</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.8} />
                      <span>Reserve Seat</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
