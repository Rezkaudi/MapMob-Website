export function getPage<T>(items: readonly T[], pageIndex: number, pageSize: number): readonly T[] {
  const start = pageIndex * pageSize;
  return items.slice(start, start + pageSize);
}

export function countPages(itemCount: number, pageSize: number): number {
  return Math.ceil(itemCount / pageSize);
}
