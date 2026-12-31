import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NewsService } from './news.service';

describe('NewsService', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  it('loads the subject and reloads when it changes', async () => {
    const subject = signal('top-stories');
    const resource = TestBed.runInInjectionContext(() => TestBed.inject(NewsService).news(subject));

    TestBed.tick();
    backend.expectOne('/assets/news/top-stories.json').flush({ title: 'First' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(resource.value()?.title).toBe('First');

    subject.set('local');
    TestBed.tick();
    backend.expectOne('/assets/news/local.json').flush({ title: 'Second' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(resource.value()?.title).toBe('Second');
  });
});
