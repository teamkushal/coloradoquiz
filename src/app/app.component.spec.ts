import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { HandleUnrecoverableStateService } from './handle-unrecoverable-state.service';
import { IpinfoService } from './ipinfo.service';
import { PromptUpdateService } from './prompt-update.service';

describe('AppComponent', () => {
  const ensureCached = vi.fn();
  const updateReady = signal(false);
  const unrecoverable = signal(false);

  beforeEach(() => {
    ensureCached.mockClear();
    updateReady.set(false);
    unrecoverable.set(false);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: IpinfoService, useValue: { ensureCached } },
        { provide: PromptUpdateService, useValue: { updateReady } },
        { provide: HandleUnrecoverableStateService, useValue: { unrecoverable } },
      ],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    return { fixture, banner: () => element.querySelector('.update-banner')?.textContent?.trim() };
  }

  it('looks up the IP details on start', async () => {
    await render();
    expect(ensureCached).toHaveBeenCalledTimes(1);
  });

  it('shows no banner while the app is current', async () => {
    const { banner } = await render();
    expect(banner()).toBe('');
  });

  it('offers a reload when a new version is ready', async () => {
    const { fixture, banner } = await render();
    updateReady.set(true);
    await fixture.whenStable();
    expect(banner()).toContain('A new version of Colorado Quiz is ready.');
    expect(banner()).toContain('Reload');
  });

  it('asks for a reload when the service worker cannot recover', async () => {
    const { fixture, banner } = await render();
    unrecoverable.set(true);
    await fixture.whenStable();
    expect(banner()).toContain('needs to be reloaded');
  });
});
