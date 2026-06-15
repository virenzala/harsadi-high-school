import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  return next(req).pipe(
    catchError(err => {
      // Auto logout if 401 Unauthorized response returned from API (except login api itself)
      if (err.status === 401 && !req.url.includes('/api/auth/login')) {
        authService.logout();
      }
      const error = err.error?.message || err.statusText || 'An unexpected error occurred';
      return throwError(() => new Error(error));
    })
  );
};
