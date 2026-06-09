import { Reveal } from "./Reveal";

const items = [
  "אתה מחפש הזדמנות השקעה אטרקטיבית ומוכן לשמוע עליה לפני כולם.",
  "נמאס לך לשמוע ״הבטחות״ בלי מספרים אמיתיים מאחוריהן.",
  "אתה רוצה להיכנס מוקדם, בתנאים הכי טובים, לפני שהמחיר עולה.",
  "אתה החלטי ורוצה לתפוס הזדמנות שלא תחזור.",
];

export function AudienceList() {
  return (
    <section className="border-y border-line-2 bg-paper-2 py-14 md:py-20">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <p className="mb-3 text-xs font-bold tracking-[2px] text-gold-2">למי זה מתאים</p>
          <h2 className="max-w-[22ch] font-display text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.1] tracking-[-0.5px] text-ink">
            הוובינר הזה הוא בשבילך אם…
          </h2>
        </Reveal>

        <ul className="mt-10 grid border border-line-2 sm:grid-cols-2">
          {items.map((text, i) => (
            <li
              key={i}
              className="border border-line-2 px-6 pb-10 pt-6"
            >
              <Reveal delay={i * 0.06}>
                <span className="font-display text-[1.3rem] text-gold-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-[1.1rem] text-ink-2">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
