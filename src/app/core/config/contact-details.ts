import { InjectionToken } from '@angular/core';

export interface ContactDetails {
  readonly phone: string;
  readonly email: string;
  readonly address: string;
}

export const CONTACT_DETAILS = new InjectionToken<ContactDetails>('CONTACT_DETAILS', {
  factory: () => ({ phone: '0945678899', email: 'mabmob@gmail.com', address: 'سوريا،طرطوس' }),
});
