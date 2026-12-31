import { BirthdayCanvasLoader } from "@/components/three/BirthdayCanvasLoader";
import { HeroOverlay } from "@/components/ui/HeroOverlay";
import { MemoriesSection } from "@/components/ui/MemoriesSection";

export default function Home() {
  return (
    <main>
      <section className="relative h-dvh overflow-hidden">
        <BirthdayCanvasLoader />
        <HeroOverlay />
      </section>
      <MemoriesSection />
    </main>
  );
}
