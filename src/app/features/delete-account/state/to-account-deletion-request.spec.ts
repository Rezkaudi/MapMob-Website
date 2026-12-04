import { toAccountDeletionRequest } from './to-account-deletion-request';

describe('toAccountDeletionRequest', () => {
  const formValue = {
    fullName: '  سامر أحمد ',
    email: ' samer@example.com ',
    dialCode: '+963',
    phoneNumber: ' 0945 678 899 ',
    reasonId: '',
    isOwnerConfirmed: true,
  };

  it('trims the text and joins the country code to the number without its leading zero', () => {
    expect(toAccountDeletionRequest(formValue, [])).toEqual({
      fullName: 'سامر أحمد',
      email: 'samer@example.com',
      phoneNumber: '+963945678899',
      reason: null,
    });
  });

  it('sends the label of the chosen reason', () => {
    const reasons = [{ id: 'other-account', label: 'لدي حساب آخر' }];

    expect(
      toAccountDeletionRequest({ ...formValue, reasonId: 'other-account' }, reasons).reason,
    ).toBe('لدي حساب آخر');
  });
});
