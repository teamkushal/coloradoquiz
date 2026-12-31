import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Service } from '@angular/core';
import { News } from './news';

@Service()
export class NewsService {
  /**
   * A news feed that reloads whenever `subject` changes.
   * Must be called in an injection context, such as a component field.
   */
  news(subject: () => string): HttpResourceRef<News | undefined> {
    return httpResource<News>(() => `/assets/news/${encodeURIComponent(subject())}.json`);
  }
}
