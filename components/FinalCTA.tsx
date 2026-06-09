import { Reveal } from "./Reveal";
import { RegistrationForm } from "./RegistrationForm";
import { EVENT } from "@/lib/config";

export function FinalCTA() {
  return (
    <section className="border-y border-line-2 bg-paper-2 py-14 md:py-20">
      <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-6 md:grid-cols-[1fr_0.85fr] md:gap-16">
        <Reveal>
          <div>
            <p className="mb-3 text-xs font-bold tracking-[2px] text-gold-2">
              המקומות מוגבלים
            </p>
            <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.1] tracking-[-0.5px] text-ink">
              מוכנים לראות את המספרים לפני כולם?
            </h2>
            <p className="mt-4 text-[1.15rem] text-ink-2">
              {EVENT.dayLabel} · {EVENT.dateLabel} · בשעה {EVENT.timeLabel} · שידור חי אונליין.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="border border-ink bg-card p-6 shadow-[10px_10px_0_-2px_var(--color-paper),10px_10px_0_-1px_var(--color-line-2)] md:p-9">
            <div className="text-[11px] font-bold tracking-[2px] text-gold-2">
              הרשמה לוובינר
            </div>
            <h3 className="mt-1.5 font-display text-[1.6rem] leading-tight text-ink">
              שריינו את מקומכם
            </h3>
            <p className="mb-6 mt-1 text-[13.5px] text-muted">לא צריך לגלול חזרה למעלה 🙂</p>
            <RegistrationForm placement="final" />
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
