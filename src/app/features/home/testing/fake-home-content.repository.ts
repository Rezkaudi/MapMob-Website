import { Observable, of, throwError } from 'rxjs';
import { HomeContentRepository } from '../data/home-content.repository';
import { HomeContent } from '../models/home-content';
import { buildHomeContent } from './home-content.builders';

export class FakeHomeContentRepository extends HomeContentRepository {
  content: HomeContent = buildHomeContent();
  shouldFail = false;

  getHomeContent(): Observable<HomeContent> {
    return this.shouldFail ? throwError(() => new Error('Server is down')) : of(this.content);
  }
}
