import { Reveal } from "./Reveal";
import { Countdown } from "./Countdown";
import { RegistrationForm } from "./RegistrationForm";
import { EVENT } from "@/lib/config";

export function Hero() {
  return (
    <header className="pt-10 pb-12 md:pt-16">
      <div className="mx-auto max-w-[1140px] px-6">
        {/* dateline */}
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-4 border-b border-line-2 pb-4 text-[13px] font-bold tracking-[1.5px] text-gold-2">
            <span>חשיפה ראשונה</span>
            <Dot />
            <span>{EVENT.dayLabel} {EVENT.dateLabel}</span>
            <Dot />
            <span>שידור חי {EVENT.timeLabel}</span>
          </div>
        </Reveal>

        <div className="grid items-start gap-10 md:grid-cols-[1.25fr_0.95fr] md:gap-16">
          {/* copy */}
          <div>
            <Reveal>
              <h1 className="font-display text-[clamp(2.7rem,6.5vw,5rem)] leading-[1.05] tracking-[-1px] text-ink">
                פריסייל בתנאים <span className="mark-gold">שאסור לפספס</span>
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[30ch] text-[clamp(1.1rem,2.2vw,1.4rem)] leading-[1.55] text-ink-2">
                דירות פריסייל להשקעה או למגורים בהובלת אחד היזמים החזקים בישראל,
                החל מ־<span className="font-bold text-ink whitespace-nowrap">{EVENT.equity}</span>.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <dl className="mt-10 border-t border-line-2">
                <Fact term="הפרויקט" value="נחשף לראשונה בוובינר" />
                <Fact term="המספרים" value="גלויים · בלי הבטחות" />
                <Fact term="היזם" value="פנים אל פנים, בשידור חי" />
              </dl>
            </Reveal>
          </div>

          {/* form panel */}
          <Reveal delay={0.12}>
            <aside
              id="register"
              className="scroll-mt-24 border border-ink bg-card p-6 shadow-[10px_10px_0_-2px_var(--color-paper-2),10px_10px_0_-1px_var(--color-line-2)] md:p-9"
            >
              <div className="text-[11px] font-bold tracking-[2px] text-gold-2">
                הרשמה לוובינר
              </div>
              <h2 className="mt-1.5 font-display text-[1.6rem] leading-tight text-ink">
                שריינו את מקומכם
              </h2>
              <p className="mb-6 mt-1 text-[13.5px] text-muted">
                ⏳ נותרו <Countdown /> דקות להרשמה
              </p>
              <RegistrationForm placement="hero" />
            </aside>
          </Reveal>
        </div>
      </div>
    </header>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line py-3 text-[15px]">
      <dt className="text-muted">{term}</dt>
      <dd className="font-display text-ink">{value}</dd>
    </div>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-line-2" aria-hidden />;
}
