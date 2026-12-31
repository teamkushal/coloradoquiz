import { TestBed } from '@angular/core/testing';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { PromptUpdateService } from './prompt-update.service';

describe('PromptUpdateService', () => {
  let versionUpdates: Subject<VersionEvent>;
  const checkForUpdate = vi.fn(() => Promise.resolve(false));

  function setup(isEnabled: boolean): PromptUpdateService {
    versionUpdates = new Subject<VersionEvent>();
    TestBed.configureTestingModule({
      providers: [{ provide: SwUpdate, useValue: { isEnabled, versionUpdates, checkForUpdate } }],
    });
    return TestBed.inject(PromptUpdateService);
  }

  beforeEach(() => {
    vi.useFakeTimers();
    checkForUpdate.mockClear();
  });

  afterEach(() => vi.useRealTimers());

  it('reports an update only once it is ready to use', () => {
    const service = setup(true);
    versionUpdates.next({ type: 'VERSION_DETECTED', version: { hash: 'b' } });
    expect(service.updateReady()).toBe(false);

    versionUpdates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'a' },
      latestVersion: { hash: 'b' },
    });
    expect(service.updateReady()).toBe(true);
  });

  it('checks every hour', () => {
    setup(true);
    expect(checkForUpdate).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2 * 60 * 60 * 1000);
    expect(checkForUpdate).toHaveBeenCalledTimes(2);
  });

  it('never checks when the service worker is disabled', () => {
    setup(false);
    vi.advanceTimersByTime(24 * 60 * 60 * 1000);
    expect(checkForUpdate).not.toHaveBeenCalled();
  });
});
