import type { Metadata } from "next";
import Link from "next/link";
import { ThankYouLead } from "@/components/ThankYouLead";
import { EVENT } from "@/lib/config";

export const metadata: Metadata = {
  title: "ההרשמה הושלמה! הצעד הבא חשוב | וובינר 16.6",
  description:
    "ההרשמה לוובינר בוצעה בהצלחה. הצטרפו עכשיו לקבוצת הווטסאפ השקטה כדי לקבל את הקישור לשידור, תזכורות וחומרים בלעדיים.",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <ThankYouLead />
      <div className="w-full max-w-[620px] text-center">
        {/* confirmation */}
        <div className="mx-auto mb-6 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-gold bg-card text-[34px] text-gold-2">
          ✓
        </div>
        <h1 className="font-display text-[clamp(1.9rem,5vw,2.6rem)] leading-tight text-ink">
          ההרשמה בוצעה בהצלחה!
          <br />
          המקום שלך שמור 🎉
        </h1>
        <p className="mt-3 text-[1.05rem] text-ink-2">
          שלחנו לך אישור למייל. נתראה בשידור:
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <Chip>
            📅 {EVENT.dayLabel}, <strong className="text-gold-2">{EVENT.dateLabel}</strong>
          </Chip>
          <Chip>
            🕗 בשעה <strong className="text-gold-2">{EVENT.timeLabel}</strong>
          </Chip>
        </div>

        {/* critical next step */}
        <div className="mt-10 border border-ink bg-card p-8 text-start shadow-[10px_10px_0_-2px_var(--color-paper-2),10px_10px_0_-1px_var(--color-line-2)]">
          <span className="inline-block rounded-full bg-gold/15 px-3.5 py-1.5 text-[13px] font-bold text-gold-2">
            ⚠️ אל תסגרו את הדף
          </span>
          <h2 className="mt-4 font-display text-[1.5rem] text-ink">
            חכו! הצעד הבא הוא החשוב ביותר
          </h2>
          <p className="mt-3 text-[1.02rem] text-ink-2">
            כדי לקבל את <strong className="text-ink">הקישור הישיר לשידור</strong>, תזכורות
            לפני שמתחילים ו<strong className="text-ink">חומרי עזר בלעדיים</strong> הצטרפו
            עכשיו לקבוצת הווטסאפ השקטה. רק חברי הקבוצה מקבלים את הקישור ביום השידור.
          </p>

          <a
            href={EVENT.whatsappUrl}
            target="_blank"
            rel="noopener"
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-[3px] bg-ink px-7 py-4 text-[1.05rem] font-bold text-paper transition-[filter,background-color] hover:bg-gold-2"
          >
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className="h-6 w-6 shrink-0">
              <path d="M16 .5C7.5.5.6 7.4.6 15.9c0 2.8.7 5.4 2.1 7.8L.5 31.5l8-2.1c2.3 1.3 4.9 1.9 7.5 1.9 8.5 0 15.4-6.9 15.4-15.4S24.5.5 16 .5zm0 28.1c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.7 12.7 0 01-2-6.7C3.1 8.8 8.9 3.1 16 3.1c3.4 0 6.6 1.3 9 3.8a12.6 12.6 0 013.8 9c0 7-5.8 12.7-12.8 12.7zm7-9.5c-.4-.2-2.3-1.1-2.6-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.7.2-.2.2-.4.4-.6.1-.3 0-.5 0-.7-.1-.2-.9-2.1-1.2-2.9-.3-.8-.6-.6-.9-.7h-.7c-.2 0-.6.1-.9.5-.3.4-1.2 1.2-1.2 2.9 0 1.7 1.2 3.3 1.4 3.6.2.2 2.5 3.8 6 5.3.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.2-.7-.4z" />
            </svg>
            לחצו כאן למעבר לקבוצת הווטסאפ
          </a>

          <p className="mt-4 text-[13.5px] text-muted">
            🔕 אל דאגה — זו קבוצה שקטה לעדכונים בלבד, ללא חפירות.
          </p>
        </div>

        <p className="mt-7 text-[13.5px] text-muted">
          נרשמת בטעות או צריך עזרה?{" "}
          <Link href="/" className="text-gold-2 underline-offset-2 hover:underline">
            חזרה לדף ההרשמה
          </Link>
        </p>
      </div>
    </main>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[3px] border border-line-2 bg-card px-4 py-2 text-sm font-semibold text-ink">
      {children}
    </div>
  );
}
