import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HeroMedia } from "@/components/HeroMedia";
import { AudienceList } from "@/components/AudienceList";
import { Speaker } from "@/components/Speaker";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <HeroMedia />
        <AudienceList />
        <Speaker />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
