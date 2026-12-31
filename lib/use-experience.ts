"use client";

import { useSyncExternalStore } from "react";
import {
  getExperience,
  subscribeExperience,
  type ExperienceState,
} from "@/lib/experience-store";

export function useExperience<T>(selector: (state: ExperienceState) => T): T {
  return useSyncExternalStore(
    subscribeExperience,
    () => selector(getExperience()),
    () => selector(getExperience()),
  );
}
