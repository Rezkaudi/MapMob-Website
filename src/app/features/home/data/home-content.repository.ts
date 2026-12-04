import { Observable } from 'rxjs';
import { HomeContent } from '../models/home-content';

export abstract class HomeContentRepository {
  abstract getHomeContent(): Observable<HomeContent>;
}
