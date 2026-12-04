import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HomeContent } from '../models/home-content';
import { HOME_CONTENT } from './home-content.data';
import { HomeContentRepository } from './home-content.repository';

@Injectable()
export class HomeContentStaticRepository extends HomeContentRepository {
  getHomeContent(): Observable<HomeContent> {
    return of(HOME_CONTENT);
  }
}
