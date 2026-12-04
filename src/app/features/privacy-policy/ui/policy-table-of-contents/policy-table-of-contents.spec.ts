import { renderComponent } from '../../../../shared/testing/render-component';
import { buildPolicySection } from '../../testing/privacy-policy.builders';
import { PolicyTableOfContents } from './policy-table-of-contents';

describe('PolicyTableOfContents', () => {
  const sections = [
    buildPolicySection({ id: 'introduction', title: 'مقدمة' }),
    buildPolicySection({ id: 'contact-us', title: 'التواصل معنا' }),
  ];

  async function renderContents(activeSectionId: string | null) {
    const { element } = await renderComponent(PolicyTableOfContents, { sections, activeSectionId });
    return element;
  }

  it('links every section to its anchor on the page', async () => {
    const element = await renderContents(null);

    const hrefs = [...element.querySelectorAll('nav a')].map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual(['/#introduction', '/#contact-us']);
  });

  it('marks the section being read', async () => {
    const element = await renderContents('contact-us');

    const current = element.querySelector('[aria-current="location"]');
    expect(current?.textContent?.trim()).toBe('التواصل معنا');
  });
});
