import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const httpErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);

  return next(request).pipe(
    catchError((error: unknown) => {
      const isLoginRequest = request.url.includes('/users/auth');

      if (error instanceof HttpErrorResponse && error.status === 401 && !isLoginRequest) {
        void router.navigateByUrl('/');
      }

      return throwError(() => error);
    }),
  );
};
