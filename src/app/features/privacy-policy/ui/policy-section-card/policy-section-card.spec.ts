import { renderComponent } from '../../../../shared/testing/render-component';
import { buildPolicySection } from '../../testing/privacy-policy.builders';
import { PolicySectionCard } from './policy-section-card';

describe('PolicySectionCard', () => {
  async function renderCard(section = buildPolicySection()) {
    const { element } = await renderComponent(PolicySectionCard, { section });
    return element;
  }

  it('is an article labelled by its heading, with the section anchor', async () => {
    const element = await renderCard(buildPolicySection({ id: 'introduction', title: 'مقدمة' }));

    const article = element.querySelector('article');
    const heading = element.querySelector('h2');
    expect(article?.id).toBe('introduction');
    expect(heading?.textContent?.trim()).toBe('مقدمة');
    expect(article?.getAttribute('aria-labelledby')).toBe(heading?.id);
  });

  it('shows paragraphs, notes and list items', async () => {
    const element = await renderCard(
      buildPolicySection({
        blocks: [
          { kind: 'paragraph', text: 'فقرة أولى.' },
          { kind: 'list', items: ['بند أول.', 'بند ثان.'] },
          { kind: 'note', text: '[ملاحظة]' },
        ],
      }),
    );

    expect([...element.querySelectorAll('li')].map((item) => item.textContent?.trim())).toEqual([
      'بند أول.',
      'بند ثان.',
    ]);
    expect(element.textContent).toContain('فقرة أولى.');
    expect(element.textContent).toContain('[ملاحظة]');
  });

  it('links to another page', async () => {
    const element = await renderCard(
      buildPolicySection({
        blocks: [{ kind: 'link', label: 'طلب حذف الحساب', path: '/delete-account' }],
      }),
    );

    const link = element.querySelector('a');
    expect(link?.textContent?.trim()).toBe('طلب حذف الحساب');
    expect(link?.getAttribute('href')).toBe('/delete-account');
  });

  it('shows contact cards and links the email', async () => {
    const element = await renderCard(
      buildPolicySection({
        blocks: [
          {
            kind: 'contact-cards',
            cards: [
              { label: 'البريد الإلكتروني للخصوصية', value: 'a@b.co', href: 'mailto:a@b.co' },
              { label: 'عنوان التواصل', value: 'سوريا', href: null },
            ],
          },
        ],
      }),
    );

    expect(element.querySelector('a[href="mailto:a@b.co"]')?.textContent?.trim()).toBe('a@b.co');
    expect(element.textContent).toContain('عنوان التواصل');
    expect(element.textContent).toContain('سوريا');
  });
});
