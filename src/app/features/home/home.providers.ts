import { Provider } from '@angular/core';
import { HomeContentRepository } from './data/home-content.repository';
import { HomeContentStaticRepository } from './data/home-content-static.repository';

export function provideHomeFeature(): Provider[] {
  return [{ provide: HomeContentRepository, useClass: HomeContentStaticRepository }];
}
