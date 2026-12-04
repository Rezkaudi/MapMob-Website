import { Provider } from '@angular/core';
import { AccountDeletionHttpRepository } from './data/account-deletion-http.repository';
import { AccountDeletionRepository } from './data/account-deletion.repository';

export function provideDeleteAccountFeature(): Provider[] {
  return [{ provide: AccountDeletionRepository, useClass: AccountDeletionHttpRepository }];
}
