import { Howl } from "howler";

let music: Howl | null = null;

export function getBirthdayMusic(src: string) {
  if (!music) {
    music = new Howl({
      src: [src],
      loop: true,
      volume: 0.35,
      html5: true,
    });
  }

  return music;
}

export function disposeBirthdayMusic() {
  music?.unload();
  music = null;
}
