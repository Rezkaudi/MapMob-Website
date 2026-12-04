/** The visible section that comes first on the page, or null when none is visible. */
export function findActiveSection(
  orderedIds: readonly string[],
  visibleIds: ReadonlySet<string>,
): string | null {
  return orderedIds.find((id) => visibleIds.has(id)) ?? null;
}
