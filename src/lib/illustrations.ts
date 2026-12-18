import fs from 'fs';
import path from 'path';

/**
 * Illustration slots. To replace the built-in drawing, put a file named
 * <slot>.webp (or .png) into public/illustrations/ and rebuild. Nothing else changes.
 */
export type Slot = {
  w: number; h: number;
  screen?: { x: number; y: number; w: number; h: number };
};

export const SLOTS = {
  'solution-security':    { w: 1200, h: 800 },
  'solution-buildings':   { w: 1200, h: 800 },
  'solution-hotels':      { w: 1200, h: 800 },
  'solution-logistics':   { w: 1200, h: 800 },
  'solution-industry':    { w: 1200, h: 800 },
  'solution-parking':     { w: 1200, h: 800 },
  'solution-coldrooms':   { w: 1200, h: 800 },
  'solution-agriculture': { w: 1200, h: 800 },
  'solution-remote':      { w: 1200, h: 800 },
  'og-image': { w: 1200, h: 630 },
} satisfies Record<string, Slot>;

export type SlotName = keyof typeof SLOTS;

export function illustration(slot: SlotName): (Slot & { src: string }) | null {
  for (const ext of ['webp', 'png']) {
    const file = path.join(process.cwd(), 'public', 'illustrations', `${slot}.${ext}`);
    if (fs.existsSync(file)) return { ...SLOTS[slot], src: `/illustrations/${slot}.${ext}` };
  }
  return null;
}
