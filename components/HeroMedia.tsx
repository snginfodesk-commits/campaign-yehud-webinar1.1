import { Reveal } from "./Reveal";

// Cinematic media band — the visual "hook".
//
// VIDEO SLOT: today this renders an inline SVG poster. When the AI clip is ready
// (Nano Banana Pro keyframe → Seedance 2.0 image-to-video), drop the files into
// /public and replace the <PosterSVG/> below with:
//
//   <video
//     className="h-full w-full object-cover"
//     autoPlay muted loop playsInline
//     poster="/hero-poster.webp"
//   >
//     <source src="/hero.webm" type="video/webm" />
//     <source src="/hero.mp4" type="video/mp4" />
//   </video>
//
// Keep the dark overlay + caption; they give text contrast over motion.
export function HeroMedia() {
  return (
    <section className="bg-paper pb-4">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <figure className="relative overflow-hidden rounded-[4px] border border-ink/15">
            <div className="aspect-[21/9] w-full">
              <PosterSVG />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 start-5 font-display text-paper text-[15px] tracking-wide drop-shadow">
              חשיפה ראשונה · הפרויקט נחשף בשידור החי
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

// Refined editorial skyline placeholder. Replaced by the AI video clip later.
function PosterSVG() {
  return (
    <svg
      viewBox="0 0 1200 514"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="קו רקיע — מקום שמור לסרטון החשיפה"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.30 0.04 260)" />
          <stop offset="0.55" stopColor="oklch(0.24 0.03 260)" />
          <stop offset="1" stopColor="oklch(0.18 0.025 260)" />
        </linearGradient>
        <radialGradient id="sun" cx="0.78" cy="0.32" r="0.4">
          <stop offset="0" stopColor="oklch(0.78 0.12 75 / 0.85)" />
          <stop offset="1" stopColor="oklch(0.78 0.12 75 / 0)" />
        </radialGradient>
      </defs>
      <rect width="1200" height="514" fill="url(#sky)" />
      <rect width="1200" height="514" fill="url(#sun)" />
      <circle cx="936" cy="164" r="52" fill="oklch(0.82 0.11 80 / 0.55)" />
      {/* skyline */}
      <g fill="oklch(0.16 0.02 260)">
        <rect x="60" y="300" width="90" height="214" />
        <rect x="170" y="250" width="70" height="264" />
        <rect x="260" y="330" width="60" height="184" />
        <rect x="340" y="210" width="86" height="304" />
        <rect x="446" y="290" width="64" height="224" />
        <rect x="530" y="160" width="78" height="354" />
        <rect x="628" y="270" width="70" height="244" />
        <rect x="718" y="320" width="58" height="194" />
        <rect x="796" y="230" width="92" height="284" />
        <rect x="908" y="300" width="66" height="214" />
        <rect x="994" y="200" width="80" height="314" />
        <rect x="1094" y="320" width="66" height="194" />
      </g>
      {/* window lights */}
      <g fill="oklch(0.82 0.11 80 / 0.5)">
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 3 }).map((_, c) => (
            <rect
              key={`a${r}-${c}`}
              x={356 + c * 22}
              y={236 + r * 34}
              width="10"
              height="16"
            />
          ))
        )}
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 3 }).map((_, c) => (
            <rect
              key={`b${r}-${c}`}
              x={546 + c * 20}
              y={188 + r * 36}
              width="9"
              height="15"
            />
          ))
        )}
      </g>
    </svg>
  );
}
