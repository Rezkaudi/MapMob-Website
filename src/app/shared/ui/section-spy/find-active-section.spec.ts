import { findActiveSection } from './find-active-section';

describe('findActiveSection', () => {
  const orderedIds = ['first', 'second', 'third'];

  it('picks the visible section that comes first on the page', () => {
    expect(findActiveSection(orderedIds, new Set(['third', 'second']))).toBe('second');
  });

  it('gives null when no section is visible', () => {
    expect(findActiveSection(orderedIds, new Set())).toBeNull();
  });
});
