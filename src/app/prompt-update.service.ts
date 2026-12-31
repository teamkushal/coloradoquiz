import { DestroyRef, inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';
import { filter, map } from 'rxjs';

const CHECK_INTERVAL_MS = 60 * 60 * 1000;

/**
 * Looks for a new deployment every hour while the app is open and says when one
 * is ready. It never reloads the page by itself: that would throw away the
 * answers of anyone who is in the middle of a quiz.
 */
@Service()
export class PromptUpdateService {
  private readonly updates = inject(SwUpdate);

  /** True once a new version has been downloaded and a reload would activate it. */
  readonly updateReady = toSignal(
    this.updates.versionUpdates.pipe(
      filter((event) => event.type === 'VERSION_READY'),
      map(() => true),
    ),
    { initialValue: false },
  );

  constructor() {
    if (!this.updates.isEnabled) {
      return;
    }
    const timer = setInterval(() => this.checkForUpdates(), CHECK_INTERVAL_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private checkForUpdates(): void {
    this.updates
      .checkForUpdate()
      .catch((error) => console.error('Service worker update check failed', error));
  }
}
