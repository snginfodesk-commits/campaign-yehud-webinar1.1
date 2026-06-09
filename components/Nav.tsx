export function Nav() {
  return (
    <nav className="sticky top-0 z-30 border-b border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-6 py-3.5">
        <a href="#register" className="leading-none" aria-label="צמד ברזל · יזמות ונדל״ן">
          <span className="font-display text-[22px] tracking-wide text-ink">צמד ברזל</span>
          <span className="mt-0.5 block text-[10px] tracking-[4px] text-gold-2">
            יזמות ונדל״ן
          </span>
        </a>
        <a
          href="#register"
          className="border-b-2 border-gold pb-0.5 text-sm font-bold text-ink transition-colors hover:text-gold-2"
        >
          להרשמה
        </a>
      </div>
    </nav>
  );
}
