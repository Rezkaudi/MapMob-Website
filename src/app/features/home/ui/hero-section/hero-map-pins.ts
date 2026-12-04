export interface HeroMapPin {
  readonly imageUrl: string;
  /** Position on the 1512px-wide design frame, measured from the top of the pins band. */
  readonly left: number;
  readonly top: number;
}

/** The design frame is 1512px wide; pins are placed as a share of it. */
export const DESIGN_FRAME_WIDTH = 1512;

export const HERO_MAP_PINS: readonly HeroMapPin[] = [
  { imageUrl: '/images/home/map-pin-1.webp', left: 1262, top: 7 },
  { imageUrl: '/images/home/map-pin-2.webp', left: 133, top: 17 },
  { imageUrl: '/images/home/map-pin-3.webp', left: 666, top: 97 },
  { imageUrl: '/images/home/map-pin-4.webp', left: 300, top: 170 },
  { imageUrl: '/images/home/map-pin-5.webp', left: 1018, top: 206 },
];
