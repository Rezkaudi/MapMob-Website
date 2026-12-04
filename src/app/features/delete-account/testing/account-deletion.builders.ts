import { AccountDeletionRequest } from '../models/account-deletion-request';

export function buildDeletionRequest(
  overrides: Partial<AccountDeletionRequest> = {},
): AccountDeletionRequest {
  return {
    fullName: 'سامر أحمد',
    email: 'samer@example.com',
    phoneNumber: '+963945678899',
    reason: null,
    ...overrides,
  };
}
