/** The message shown under each field, by the validator that failed. */
export const ACCOUNT_DELETION_FIELD_ERRORS = {
  fullName: { required: 'يرجى إدخال اسمك الكامل.' },
  email: { required: 'يرجى إدخال بريدك الإلكتروني.', email: 'يرجى إدخال بريد إلكتروني صحيح.' },
  phoneNumber: { required: 'يرجى إدخال رقم هاتفك.', pattern: 'يرجى إدخال رقم هاتف صحيح.' },
  isOwnerConfirmed: { required: 'يرجى تأكيد أنك صاحب الحساب.' },
} as const satisfies Record<string, Record<string, string>>;

export type AccountDeletionCheckedField = keyof typeof ACCOUNT_DELETION_FIELD_ERRORS;
