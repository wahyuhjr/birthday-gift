import { BirthdayCanvasLoader } from "@/components/three/BirthdayCanvasLoader";
import { ClickBurst } from "@/components/ui/ClickBurst";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { FinaleFireworks } from "@/components/ui/FinaleFireworks";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { PhotoLightbox } from "@/components/ui/PhotoLightbox";
import { StoryChrome } from "@/components/ui/StoryChrome";
import { StorySections } from "@/components/ui/StorySections";

export default function Home() {
  return (
    <>
      <BirthdayCanvasLoader />
      <FinaleFireworks />
      <CursorTrail />
      <ClickBurst />
      <StoryChrome />
      <StorySections />
      <PhotoLightbox />
      <IntroLoader />
    </>
  );
}
