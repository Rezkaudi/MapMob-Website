import { measureScrollRoom } from './measure-scroll-room';

describe('measureScrollRoom', () => {
  it('has room toward the end only at the start', () => {
    expect(measureScrollRoom({ scrollLeft: 0, scrollWidth: 1000, clientWidth: 400 })).toEqual({
      canScrollTowardStart: false,
      canScrollTowardEnd: true,
    });
  });

  it('reads negative right-to-left offsets as distance from the start', () => {
    expect(measureScrollRoom({ scrollLeft: -300, scrollWidth: 1000, clientWidth: 400 })).toEqual({
      canScrollTowardStart: true,
      canScrollTowardEnd: true,
    });
  });

  it('has room toward the start only at the end', () => {
    expect(measureScrollRoom({ scrollLeft: -600, scrollWidth: 1000, clientWidth: 400 })).toEqual({
      canScrollTowardStart: true,
      canScrollTowardEnd: false,
    });
  });

  it('ignores sub-pixel leftovers from zoomed screens', () => {
    expect(measureScrollRoom({ scrollLeft: -599.5, scrollWidth: 1000, clientWidth: 400 })).toEqual({
      canScrollTowardStart: true,
      canScrollTowardEnd: false,
    });
  });

  it('has no room when everything fits', () => {
    expect(measureScrollRoom({ scrollLeft: 0, scrollWidth: 400, clientWidth: 400 })).toEqual({
      canScrollTowardStart: false,
      canScrollTowardEnd: false,
    });
  });
});
