/** A paragraph, or a smaller note left for the legal review. */
export interface PolicyTextBlock {
  readonly kind: 'paragraph' | 'note';
  readonly text: string;
}
