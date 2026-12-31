export type ExperienceState = {
  scroll: number;
  sectionProgress: number;
  activeSection: string;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
  introReady: boolean;
  giftOpen: boolean;
  candlesBlown: boolean;
  cardOpen: boolean;
  poppedBalloons: string[];
  activePhoto: string | null;
  burstId: number;
};

const listeners = new Set<() => void>();

let state: ExperienceState = {
  scroll: 0,
  sectionProgress: 0,
  activeSection: "intro",
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  introReady: false,
  giftOpen: false,
  candlesBlown: false,
  cardOpen: false,
  poppedBalloons: [],
  activePhoto: null,
  burstId: 0,
};

export function getExperience() {
  return state;
}

export function setExperience(partial: Partial<ExperienceState>) {
  state = { ...state, ...partial };
  listeners.forEach((listener) => listener());
}

export function subscribeExperience(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function popBalloon(id: string) {
  if (state.poppedBalloons.includes(id)) return;
  setExperience({
    poppedBalloons: [...state.poppedBalloons, id],
    burstId: state.burstId + 1,
  });
}

export function openGift() {
  if (state.giftOpen) return;
  setExperience({ giftOpen: true, burstId: state.burstId + 1 });
}

export function blowCandles() {
  if (state.candlesBlown) return;
  setExperience({ candlesBlown: true, burstId: state.burstId + 1 });
}

export function openCard() {
  if (state.cardOpen) return;
  setExperience({ cardOpen: true, burstId: state.burstId + 1 });
}

export function finishIntro() {
  if (state.introReady) return;
  setExperience({ introReady: true });
}
