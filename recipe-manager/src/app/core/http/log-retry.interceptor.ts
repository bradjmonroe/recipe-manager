import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, retry, throwError } from 'rxjs';

export const logRetryInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('[HTTP]', req.method, req.url);
  return next(req).pipe(
    retry(1),
    catchError(err => {
      console.error('HTTP error', err);
      return throwError(() => err);
    })
  );
};
