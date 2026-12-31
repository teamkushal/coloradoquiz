import { HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from './loading.service';

/**
 * Set to `false` on background requests (telemetry, IP lookup) so that a slow or
 * blocked third party never covers the page with the loading overlay.
 */
export const SHOW_LOADING = new HttpContextToken(() => true);

/** Shows the global loading spinner for the lifetime of every foreground HTTP request. */
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.context.get(SHOW_LOADING)) {
    return next(req);
  }
  const loading = inject(LoadingService);
  loading.show();
  return next(req).pipe(finalize(() => loading.hide()));
};
