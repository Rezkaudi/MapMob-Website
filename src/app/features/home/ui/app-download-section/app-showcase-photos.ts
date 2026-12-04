export interface AppShowcasePhoto {
  readonly imageUrl: string;
  /** Centre point and size on the 1512px-wide design stage. */
  readonly centerX: number;
  readonly centerY: number;
  readonly width: number;
  readonly height: number;
  readonly rotation: number;
}

export const APP_SHOWCASE_PHOTOS: readonly AppShowcasePhoto[] = [
  {
    imageUrl: '/images/home/app-photo-clinic.webp',
    centerX: -5.9,
    centerY: 580,
    width: 180,
    height: 210,
    rotation: -4,
  },
  {
    imageUrl: '/images/home/app-photo-restaurant.webp',
    centerX: 324.4,
    centerY: 568.8,
    width: 240,
    height: 266,
    rotation: -5,
  },
  {
    imageUrl: '/images/home/app-photo-pharmacy.webp',
    centerX: 1151,
    centerY: 524.4,
    width: 260,
    height: 310,
    rotation: 2,
  },
  {
    imageUrl: '/images/home/app-photo-salon.webp',
    centerX: 1479.8,
    centerY: 571,
    width: 180,
    height: 200,
    rotation: -8.488,
  },
];

/** The orange ribbons behind the phone, traced from the design preview (strokes are 100px wide). */
export const APP_SHOWCASE_RIBBONS: readonly string[] = [
  'M390 862 L557 550 C610 483.5 686.3 314.6 789.3 316.8 C849.6 322.2 894.8 412.6 874.1 467.5 C868 557 856 617 840 700',
  'M150 1100 L289 520',
  'M975 870 L1100 620 C1140 520 1190 520 1215 620 L1270 870',
];
