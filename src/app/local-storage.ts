import { DOCUMENT, inject, InjectionToken } from '@angular/core';

/**
 * `localStorage`, or `null` when the browser refuses access to it. With cookies
 * blocked, merely reading `window.localStorage` throws, which would otherwise
 * stop the whole app from starting.
 */
export const LOCAL_STORAGE = new InjectionToken<Storage | null>('LOCAL_STORAGE', {
  factory: () => {
    try {
      return inject(DOCUMENT).defaultView?.localStorage ?? null;
    } catch {
      return null;
    }
  },
});
