import { DeletionReason } from '../models/deletion-reason';

/** The design shows only the placeholder, so these choices still need the product team's approval. */
export const DELETION_REASONS: readonly DeletionReason[] = [
  { id: 'not-using', label: 'لم أعد أستخدم التطبيق' },
  { id: 'other-account', label: 'لدي حساب آخر' },
  { id: 'privacy', label: 'مخاوف تتعلق بالخصوصية' },
  { id: 'not-useful', label: 'لم أجد ما أبحث عنه' },
  { id: 'other', label: 'سبب آخر' },
];
