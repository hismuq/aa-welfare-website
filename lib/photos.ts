import { existsSync } from "node:fs";
import { join } from "node:path";

export type Photo = { src: string; alt: string };

export const photoSlots = {
  work: { file: "work.jpg", alt: "Members of the Society at work in Tolichowki" },
};

export function photo(slot: keyof typeof photoSlots): Photo | null {
  const { file, alt } = photoSlots[slot];
  return existsSync(join(process.cwd(), "public", "photos", file)) ? { src: `/photos/${file}`, alt } : null;
}
