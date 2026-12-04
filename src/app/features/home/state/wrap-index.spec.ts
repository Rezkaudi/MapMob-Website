import { wrapIndex } from './wrap-index';

describe('wrapIndex', () => {
  it('keeps an index that is in range', () => {
    expect(wrapIndex(2, 4)).toBe(2);
  });

  it('goes back to the start after the end', () => {
    expect(wrapIndex(4, 4)).toBe(0);
  });

  it('goes to the end before the start', () => {
    expect(wrapIndex(-1, 4)).toBe(3);
  });

  it('returns zero when there are no items', () => {
    expect(wrapIndex(3, 0)).toBe(0);
  });
});
