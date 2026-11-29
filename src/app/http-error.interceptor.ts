import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { GlobalHttpError } from './global-http-error';

export const httpErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const globalHttpError = inject(GlobalHttpError);

  return next(request).pipe(
    catchError((error: unknown) => {
      const isLoginRequest = request.url.includes('/users/auth');
      const isTournamentOrTeamPage =
        router.url.startsWith('/tournaments') || router.url.startsWith('/teams');

      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        !isLoginRequest &&
        !isTournamentOrTeamPage
      ) {
        void router.navigateByUrl('/');
      }

      if (error instanceof HttpErrorResponse && error.status === 500) {
        globalHttpError.show('Неизвестная ошибка сервера. Попробуйте позже.');
      }

      return throwError(() => error);
    }),
  );
};
