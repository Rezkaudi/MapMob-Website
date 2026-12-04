/** A chip above the featured places. A null category id means "all places". */
export interface PlaceFilter {
  readonly categoryId: string | null;
  readonly label: string;
}
