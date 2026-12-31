import { BirthdayCanvasLoader } from "@/components/three/BirthdayCanvasLoader";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { PhotoLightbox } from "@/components/ui/PhotoLightbox";
import { StoryChrome } from "@/components/ui/StoryChrome";
import { StorySections } from "@/components/ui/StorySections";

export default function Home() {
  return (
    <>
      <BirthdayCanvasLoader />
      <CursorTrail />
      <StoryChrome />
      <StorySections />
      <PhotoLightbox />
    </>
  );
}
