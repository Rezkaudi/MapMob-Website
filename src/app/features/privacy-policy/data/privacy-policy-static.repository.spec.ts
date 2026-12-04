import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CONTACT_DETAILS } from '../../../core/config/contact-details';
import { PolicyContactBlock } from '../models/policy-contact-block';
import { PrivacyPolicyStaticRepository } from './privacy-policy-static.repository';

describe('PrivacyPolicyStaticRepository', () => {
  async function loadPolicy() {
    TestBed.configureTestingModule({
      providers: [
        PrivacyPolicyStaticRepository,
        {
          provide: CONTACT_DETAILS,
          useValue: { phone: '0900000000', email: 'privacy@example.com', address: 'سوريا' },
        },
      ],
    });
    return firstValueFrom(TestBed.inject(PrivacyPolicyStaticRepository).getPolicy());
  }

  it('serves the thirteen sections of the design in order', async () => {
    const policy = await loadPolicy();

    expect(policy.sections.length).toBe(13);
    expect(policy.sections[0].title).toBe('مقدمة');
    expect(policy.sections.at(-1)?.title).toBe('التواصل معنا');
  });

  it('gives every section its own anchor', async () => {
    const policy = await loadPolicy();

    const ids = policy.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('uses the site contact email for privacy questions', async () => {
    const policy = await loadPolicy();

    const contactBlock = policy.sections
      .flatMap((section) => section.blocks)
      .find((block): block is PolicyContactBlock => block.kind === 'contact-cards');
    expect(contactBlock?.cards[0]).toEqual({
      label: 'البريد الإلكتروني للخصوصية',
      value: 'privacy@example.com',
      href: 'mailto:privacy@example.com',
    });
  });

  it('links the account deletion section to the delete account page', async () => {
    const policy = await loadPolicy();

    const deletion = policy.sections.find((section) => section.id === 'account-deletion');
    expect(deletion?.blocks).toContainEqual({
      kind: 'link',
      label: 'طلب حذف الحساب',
      path: '/delete-account',
    });
  });
});
