import { renderComponent } from '../../../../shared/testing/render-component';
import { StoryStrip } from './story-strip';

describe('StoryStrip', () => {
  it('shows each store and says which stories are new', async () => {
    const { element } = await renderComponent(StoryStrip, {
      stories: [
        { id: 'a', storeName: 'صيدلية الحياة', imageUrl: '/a.webp', hasNewStory: true },
        { id: 'b', storeName: 'مقهى النور', imageUrl: '/b.webp', hasNewStory: false },
      ],
    });

    const items = [...element.querySelectorAll('li')].map((item) =>
      item.textContent?.replace(/\s+/g, ' ').trim(),
    );

    expect(items).toEqual(['صيدلية الحياة قصة جديدة', 'مقهى النور']);
  });
});
