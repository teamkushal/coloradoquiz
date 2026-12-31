import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  it('shows the not-found page for an unknown address', async () => {
    await harness.navigateByUrl('/no/such/page');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Page not found');
    expect(TestBed.inject(DOCUMENT).title).toBe('Page not found | Colorado Quiz');
  });

  it('sends /home to the home page', async () => {
    await harness.navigateByUrl('/home');
    expect(TestBed.inject(Router).url).toBe('/');
    expect(TestBed.inject(DOCUMENT).title).toBe('Colorado Quiz');
  });
});
