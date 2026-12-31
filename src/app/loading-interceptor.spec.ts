import { HttpClient, HttpContext, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { loadingInterceptor, SHOW_LOADING } from './loading-interceptor';
import { LoadingService } from './loading.service';

describe('loadingInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let loading: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([loadingInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    loading = TestBed.inject(LoadingService);
  });

  it('shows the spinner until the request finishes', () => {
    http.get('/data').subscribe();
    expect(loading.loading()).toBe(true);
    backend.expectOne('/data').flush({});
    expect(loading.loading()).toBe(false);
  });

  it('hides the spinner when the request fails', () => {
    http.get('/data').subscribe({ error: () => undefined });
    backend.expectOne('/data').flush('', { status: 500, statusText: 'Server Error' });
    expect(loading.loading()).toBe(false);
  });

  it('leaves the spinner alone for background requests', () => {
    http.get('/data', { context: new HttpContext().set(SHOW_LOADING, false) }).subscribe();
    expect(loading.loading()).toBe(false);
    backend.expectOne('/data').flush({});
  });
});
