import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { News } from '../news';
import { NewsComponent } from './news.component';

const MOCK_NEWS: News = {
  title: 'test feed',
  dateCreated: '2024-02-01T19:35:03.000Z',
  newsItems: [
    {
      id: 1,
      title: 'A headline',
      thumbnail: '/thumb.png',
      poster: '/poster.png',
      posterAltText: 'A poster',
      summary: 'A summary',
      fullText: ['One.', 'Two.'],
    },
  ],
};

describe('NewsComponent', () => {
  let backend: HttpTestingController;
  let fixture: ComponentFixture<NewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    backend = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(NewsComponent);
  });

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }

  it('shows the top stories by default', async () => {
    fixture.detectChanges();
    backend.expectOne('/assets/news/top-stories.json').flush(MOCK_NEWS);
    await fixture.whenStable();
    expect(text()).toContain('Test Feed');
    expect(text()).toContain('A headline');
    expect(TestBed.inject(Title).getTitle()).toBe('News | test feed');
  });

  it('explains when a feed cannot be loaded', async () => {
    fixture.componentRef.setInput('title', 'nope');
    fixture.detectChanges();
    backend.expectOne('/assets/news/nope.json').flush('', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();
    expect(text()).toContain('This news page could not be loaded');
  });
});
