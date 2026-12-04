export interface ScrollRoom {
  readonly canScrollTowardStart: boolean;
  readonly canScrollTowardEnd: boolean;
}

export interface ScrollMetrics {
  readonly scrollLeft: number;
  readonly scrollWidth: number;
  readonly clientWidth: number;
}

/** Zoomed screens leave fractions of a pixel at the ends; treat those as no room. */
const EDGE_TOLERANCE_PX = 1;

export function measureScrollRoom({
  scrollLeft,
  scrollWidth,
  clientWidth,
}: ScrollMetrics): ScrollRoom {
  // Right-to-left lists report negative offsets, so measure the distance from the start.
  const distanceFromStart = Math.abs(scrollLeft);
  const distanceToEnd = scrollWidth - clientWidth - distanceFromStart;
  return {
    canScrollTowardStart: distanceFromStart > EDGE_TOLERANCE_PX,
    canScrollTowardEnd: distanceToEnd > EDGE_TOLERANCE_PX,
  };
}
