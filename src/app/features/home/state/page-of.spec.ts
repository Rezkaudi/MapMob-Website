import { countPages, getPage } from './page-of';

describe('getPage', () => {
  const letters = ['a', 'b', 'c', 'd', 'e'];

  it('returns the items of the first page', () => {
    expect(getPage(letters, 0, 2)).toEqual(['a', 'b']);
  });

  it('returns a short last page', () => {
    expect(getPage(letters, 2, 2)).toEqual(['e']);
  });

  it('returns nothing past the last page', () => {
    expect(getPage(letters, 3, 2)).toEqual([]);
  });
});

describe('countPages', () => {
  it('rounds up to fit every item', () => {
    expect(countPages(5, 2)).toBe(3);
  });

  it('counts no pages for no items', () => {
    expect(countPages(0, 4)).toBe(0);
  });
});
