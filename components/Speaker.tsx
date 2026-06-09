import Image from "next/image";
import { Reveal } from "./Reveal";
import amit from "@/public/amit.webp";

export function Speaker() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <p className="mb-3 text-xs font-bold tracking-[2px] text-gold-2">
            מי מעביר את הוובינר
          </p>
          <h2 className="max-w-[22ch] font-display text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.1] tracking-[-0.5px] text-ink">
            היזם שמאחורי המספרים
          </h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <figure>
              <div className="relative aspect-[4/5] w-full border border-ink">
                <Image
                  src={amit}
                  alt="עמית גולד, מייסד צמד ברזל"
                  fill
                  sizes="(max-width: 768px) 80vw, 240px"
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <figcaption className="mt-2 text-xs text-muted">
                עמית גולד, מייסד צמד ברזל
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-tight text-ink">
                עמית גולד
              </h3>
              <p className="mb-4 mt-1.5 text-sm font-bold tracking-[0.5px] text-gold-2">
                מייסד ובעלים · צמד ברזל יזמות ונדל״ן
              </p>
              <p className="max-w-[60ch] text-[1.08rem] text-ink-2">
                יזם נדל״ן עם ניסיון עשיר, הכשרה מקצועית ותשוקה אמיתית לתחום. ב־5
                השנים האחרונות ביצע עשרות עסקאות נדל״ן מוצלחות לעצמו ולמשקיעים.
              </p>
              <p className="mt-4 max-w-[60ch] text-[1.08rem] text-ink-2">
                מביא איתו לא רק ידע, אלא מחויבות עמוקה להצלחת הלקוחות מתוך ניסיון
                אישי בשטח. בעברו קצין בחיל האוויר — ערכים של אחריות, מקצועיות
                ומנהיגות מלווים אותו גם בעולם העסקים.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
