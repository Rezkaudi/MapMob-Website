import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from './api-error';

export const SERVER_UNREACHABLE_MESSAGE = 'تعذّر إتمام الطلب، حاول مرة أخرى';

const HTTP_NOT_FOUND = 404;

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }
      // A missing address answers with a technical English message that users should not see.
      const message =
        error.status === HTTP_NOT_FOUND
          ? SERVER_UNREACHABLE_MESSAGE
          : readServerMessage(error.error);
      return throwError(() => new ApiError(error.status, message));
    }),
  );

function readServerMessage(body: unknown): string {
  const message = (body as { message?: unknown } | null)?.message;
  return typeof message === 'string' && message ? message : SERVER_UNREACHABLE_MESSAGE;
}
