import { inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';
import { map, tap } from 'rxjs';

/**
 * Listens for the rare "unrecoverable" service-worker state, in which files the
 * running version still needs are gone. Only a reload gets the app out of it.
 */
@Service()
export class HandleUnrecoverableStateService {
  readonly unrecoverable = toSignal(
    inject(SwUpdate).unrecoverable.pipe(
      tap((event) => console.error('Unrecoverable service worker state:', event.reason)),
      map(() => true),
    ),
    { initialValue: false },
  );
}
