import type { Metadata } from "next";
import { Suez_One, Alef } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MetaPixel } from "@/components/MetaPixel";
import "./globals.css";

const suez = Suez_One({
  weight: "400",
  subsets: ["hebrew", "latin"],
  variable: "--font-suez",
  display: "swap",
});

const alef = Alef({
  weight: ["400", "700"],
  subsets: ["hebrew", "latin"],
  variable: "--font-alef",
  display: "swap",
});

export const metadata: Metadata = {
  title: "וובינר חשיפה: פריסייל בתנאים שאסור לפספס | 16.6 בשעה 20:30",
  description:
    "הרשמה לוובינר חינמי שבו נחשוף את הפרויקט, המספרים והיזם. דירות פריסייל להשקעה או למגורים החל מ-450 אלף הון עצמי. יום שלישי 16.6 בשעה 20:30.",
  openGraph: {
    title: "חשיפה ראשונה: פריסייל בתנאים שאסור לפספס",
    description: "16.6 בשעה 20:30 · החל מ-450 אלף הון עצמי · הרשמה לוובינר",
    type: "website",
    locale: "he_IL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${suez.variable} ${alef.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <MetaPixel />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
