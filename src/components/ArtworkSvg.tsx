import { useId, useState } from 'react';
import type { ArtworkVariant } from '../data/portalData';

/* ── Laurel Wreath & Angkor Crest Emblem (matches mockup header) ──────────── */
export function EmbassyEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 68"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 1px 4px rgba(178, 134, 46, 0.25))' }}
    >
      {/* Left laurel branch */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M36 60 C21 57 10 45 10 29 C10 18 16 10 22 7" opacity="0.88" />
        <path d="M44 60 C59 57 70 45 70 29 C70 18 64 10 58 7" opacity="0.88" />
      </g>
      {/* Laurel leaves */}
      <g fill="currentColor" opacity="0.9">
        <ellipse cx="11" cy="36" rx="3.4" ry="1.6" transform="rotate(-35 11 36)" />
        <ellipse cx="10" cy="27" rx="3.4" ry="1.6" transform="rotate(-15 10 27)" />
        <ellipse cx="13" cy="18" rx="3.2" ry="1.5" transform="rotate(15 13 18)" />
        <ellipse cx="18" cy="11" rx="2.9" ry="1.4" transform="rotate(35 18 11)" />
        <ellipse cx="17" cy="45" rx="3.4" ry="1.6" transform="rotate(-55 17 45)" />
        <ellipse cx="26" cy="53" rx="3.4" ry="1.6" transform="rotate(-70 26 53)" />

        <ellipse cx="69" cy="36" rx="3.4" ry="1.6" transform="rotate(35 69 36)" />
        <ellipse cx="70" cy="27" rx="3.4" ry="1.6" transform="rotate(15 70 27)" />
        <ellipse cx="67" cy="18" rx="3.2" ry="1.5" transform="rotate(-15 67 18)" />
        <ellipse cx="62" cy="11" rx="2.9" ry="1.4" transform="rotate(-35 62 11)" />
        <ellipse cx="63" cy="45" rx="3.4" ry="1.6" transform="rotate(55 63 45)" />
        <ellipse cx="54" cy="53" rx="3.4" ry="1.6" transform="rotate(70 54 53)" />
      </g>

      {/* Center Angkor 3-tower silhouette */}
      <g fill="currentColor">
        <path d="M36 46 L37.8 31 L39.2 21 L40 16 L40.8 21 L42.2 31 L44 46 Z" />
        <path d="M27.5 46 L29 35 L30.2 27 L31 23 L31.8 27 L33 35 L34.5 46 Z" />
        <path d="M45.5 46 L47 35 L48.2 27 L49 23 L49.8 27 L51 35 L52.5 46 Z" />
        <rect x="23" y="45.5" width="34" height="3.5" rx="0.8" />
        <rect x="21" y="50" width="38" height="2" rx="0.8" opacity="0.75" />
      </g>
    </svg>
  );
}

/* ── Sacred Lotus Ornament ─────────────────────────────────────────────────── */
export function LotusGlyph({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 28" fill="none" aria-hidden="true">
      <path
        d="M18 3C15.8 8 15 13 18 19C21 13 20.2 8 18 3Z"
        fill="currentColor"
      />
      <path
        d="M11 7.5C10.5 13 12.6 17.5 16.8 20.5C15.5 15 13.8 10.6 11 7.5Z"
        fill="currentColor"
        opacity="0.88"
      />
      <path
        d="M25 7.5C25.5 13 23.4 17.5 19.2 20.5C20.5 15 22.2 10.6 25 7.5Z"
        fill="currentColor"
        opacity="0.88"
      />
      <path
        d="M5.5 13.5C7 18.2 10.8 21 15.6 21.8C12.8 18.5 9.6 15.6 5.5 13.5Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M30.5 13.5C29 18.2 25.2 21 20.4 21.8C23.2 18.5 26.4 15.6 30.5 13.5Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M11.5 23.8H24.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

/* ── Centered Lotus Hairline Divider ───────────────────────────────────────── */
export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3.5 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#b58734]/45 dark:to-[#c9a24d]/45" />
      <LotusGlyph className="w-6 h-5 text-[#9a6f21] dark:text-[#e0ba68]" />
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#b58734]/45 dark:to-[#c9a24d]/45" />
    </div>
  );
}

/* ── Angkor & Sugar Palm Horizon Silhouette Banner (Footer Backdrop) ───────── */
export function AngkorHorizonSilhouette({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const skyGrad = `ahSky-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 800 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={skyGrad} cx="0.5" cy="0.82" r="0.62">
          <stop offset="0" stopColor="#f4c56e" stopOpacity="0.65" />
          <stop offset="0.55" stopColor="#c99341" stopOpacity="0.24" />
          <stop offset="1" stopColor="#c99341" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="180" fill={`url(#${skyGrad})`} />

      {/* Distant Angkor temple & sugar palm treeline */}
      <g fill="currentColor" opacity="0.86">
        {/* Central Angkor 5 towers */}
        <path d="M388 148 L394 114 L399 90 L405 74 L411 90 L416 114 L422 148 Z" />
        <path d="M358 148 L363 122 L368 104 L373 94 L378 104 L383 122 L388 148 Z" />
        <path d="M422 148 L427 122 L432 104 L437 94 L442 104 L447 122 L452 148 Z" />
        <path d="M328 148 L333 130 L338 118 L343 110 L348 118 L353 130 L358 148 Z" />
        <path d="M452 148 L457 130 L462 118 L467 110 L472 118 L477 130 L482 148 Z" />
        <rect x="290" y="140" width="230" height="10" />

        {/* Sugar palms left & right */}
        <g>
          <rect x="78" y="88" width="2.5" height="60" />
          <circle cx="79" cy="88" r="11" />
          <rect x="148" y="96" width="2.2" height="52" />
          <circle cx="149" cy="96" r="9.5" />
          <rect x="218" y="106" width="2" height="42" />
          <circle cx="219" cy="106" r="8" />

          <rect x="576" y="102" width="2" height="46" />
          <circle cx="577" cy="102" r="8.5" />
          <rect x="646" y="92" width="2.2" height="56" />
          <circle cx="647" cy="92" r="10" />
          <rect x="724" y="84" width="2.5" height="64" />
          <circle cx="725" cy="84" r="11.5" />
        </g>

        {/* Ground horizon band */}
        <rect x="0" y="146" width="800" height="34" />
      </g>
    </svg>
  );
}

/* ── Resilient Photographic Media Slot with SVG Fallback ────────────────────── */
export function HeritageMedia({
  imageUrl,
  fallbackVariant,
  alt,
  className = 'w-full h-full object-cover',
}: {
  imageUrl?: string;
  fallbackVariant: ArtworkVariant;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!imageUrl || errored) {
    return <GalleryArtwork variant={fallbackVariant} className={className} />;
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      loading="lazy"
    />
  );
}

/* ── Custom SVG Illustrations (Secondary Plates & Resilient Fallback) ──────── */
export function GalleryArtwork({
  variant,
  className = 'w-full h-full',
}: {
  variant: ArtworkVariant;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const g1 = `g1-${uid}`;
  const g2 = `g2-${uid}`;
  const pat = `pat-${uid}`;

  switch (variant) {
    case 'angkor-dawn':
    case 'royal-palace':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1424" />
              <stop offset=".48" stopColor="#3a2a2a" />
              <stop offset="1" stopColor="#d08f3c" />
            </linearGradient>
            <radialGradient id={g2}>
              <stop offset="0" stopColor="#ffd489" stopOpacity=".9" />
              <stop offset="1" stopColor="#ffd489" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <circle cx="74" cy="152" r="58" fill={`url(#${g2})`} />
          <g fill="#050a12">
            <path d="M60 170 L63.5 154 L67 140 L70.5 128 L74 120 L77.5 128 L81 140 L84.5 154 L88 170 Z" />
            <path d="M33 170 L36 158 L39 148 L41.5 142 L44 137 L46.5 142 L49 148 L52 158 L55 170 Z" />
            <path d="M93 170 L96 158 L99 148 L101.5 142 L104 137 L106.5 142 L109 148 L112 158 L115 170 Z" />
            <rect x="28" y="166" width="92" height="6" />
          </g>
          <rect y="171" width="148" height="25" fill="#050a12" />
        </svg>
      );

    case 'capitol':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1222" />
              <stop offset=".62" stopColor="#1e2d48" />
              <stop offset="1" stopColor="#54637c" />
            </linearGradient>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <g fill="#fff" opacity=".5">
            <circle cx="26" cy="40" r="1" />
            <circle cx="52" cy="24" r=".8" />
            <circle cx="108" cy="36" r="1.1" />
            <circle cx="128" cy="60" r=".8" />
            <circle cx="18" cy="74" r=".7" />
            <circle cx="134" cy="26" r=".7" />
          </g>
          <g fill="#060b14">
            <path d="M74 62 L78 74 L82 85 H66 L70 74 Z" />
            <rect x="68" y="82" width="12" height="10" />
            <path d="M54 128 C54 104 62 92 74 92 C86 92 94 104 94 128 Z" />
            <rect x="52" y="126" width="44" height="26" />
            <rect x="46" y="152" width="56" height="7" />
            <rect x="40" y="159" width="68" height="7" />
          </g>
          <rect y="167" width="148" height="29" fill="#060b14" />
        </svg>
      );

    case 'silk-steel':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0d1526" />
              <stop offset="1" stopColor="#1b2438" />
            </linearGradient>
            <linearGradient id={g2} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#c9a24d" stopOpacity="0" />
              <stop offset=".5" stopColor="#f0d69c" />
              <stop offset="1" stopColor="#c9a24d" stopOpacity="0" />
            </linearGradient>
            <pattern id={pat} width="13" height="13" patternUnits="userSpaceOnUse">
              <path d="M13 0H0v13" fill="none" stroke="#c9a24d" strokeWidth=".8" />
            </pattern>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <rect width="148" height="196" fill={`url(#${pat})`} opacity=".30" />
          <g opacity=".16" fill="#e6c884">
            <rect x="26" y="39" width="13" height="13" />
            <rect x="52" y="65" width="13" height="13" />
            <rect x="78" y="91" width="13" height="13" />
            <rect x="104" y="117" width="13" height="13" />
          </g>
          <path d="M-12 152 L160 58" stroke={`url(#${g2})`} strokeWidth="2.6" opacity=".9" />
          <path d="M-12 170 L160 76" stroke="#c9a24d" strokeWidth=".8" opacity=".40" />
          <path d="M-12 134 L160 40" stroke="#c9a24d" strokeWidth=".8" opacity=".25" />
        </svg>
      );

    case 'reunion':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#050b16" />
              <stop offset=".55" stopColor="#132038" />
              <stop offset="1" stopColor="#2e2334" />
            </linearGradient>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <circle cx="104" cy="54" r="16" fill="#e6c884" opacity=".9" />
          <circle cx="104" cy="54" r="32" fill="#e6c884" opacity=".08" />
          <g fill="#e6c884" opacity=".25">
            <rect x="30" y="120" width="88" height="1.2" rx=".6" />
            <rect x="40" y="129" width="68" height="1.2" rx=".6" />
            <rect x="24" y="138" width="100" height="1.2" rx=".6" />
          </g>
          <g fill="#060b14">
            <path d="M40 132 Q74 149 108 132 L102 123 H46 Z" />
            <rect x="66" y="103" width="16" height="21" rx="1" />
            <path d="M63 104 L74 93 L85 104 Z" />
          </g>
          <rect y="152" width="148" height="44" fill="#060b14" opacity=".55" />
        </svg>
      );

    case 'bayon-faces':
    case 'apsara-gold':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#09111e" />
              <stop offset=".6" stopColor="#212737" />
              <stop offset="1" stopColor="#5e462d" />
            </linearGradient>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <circle cx="74" cy="82" r="46" fill="#e6c884" opacity=".08" />
          <g fill="#060a12">
            <path d="M46 168 L52 94 L62 66 L74 52 L86 66 L96 94 L102 168 Z" />
            <path d="M24 168 L30 116 L40 94 L48 112 L52 168 Z" />
            <path d="M96 168 L100 112 L108 94 L118 116 L124 168 Z" />
          </g>
          <rect y="164" width="148" height="32" fill="#05080f" />
        </svg>
      );

    case 'potomac-dusk':
      return (
        <svg className={className} viewBox="0 0 148 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1222" />
              <stop offset=".5" stopColor="#262a42" />
              <stop offset=".75" stopColor="#7a5436" />
              <stop offset="1" stopColor="#09101d" />
            </linearGradient>
          </defs>
          <rect width="148" height="196" fill={`url(#${g1})`} />
          <path d="M71 132 L72.5 54 L74 44 L75.5 54 L77 132 Z" fill="#060a12" />
          <rect x="18" y="132" width="112" height="64" fill="#070c16" opacity=".82" />
          <rect x="72" y="138" width="4" height="28" fill="#e6c884" opacity=".22" />
          <rect x="44" y="146" width="60" height="1" fill="#e6c884" opacity=".22" />
        </svg>
      );
  }
}
