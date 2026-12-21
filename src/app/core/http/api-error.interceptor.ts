import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from './api-error';

export const SERVER_UNREACHABLE_MESSAGE = 'تعذّر إتمام الطلب، حاول مرة أخرى';
export const TOO_MANY_ATTEMPTS_MESSAGE = 'محاولات كثيرة، يرجى الانتظار دقيقة ثم المحاولة مرة أخرى';

const HTTP_NOT_FOUND = 404;
const HTTP_TOO_MANY_REQUESTS = 429;

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }
      const message = messageFor(error);
      return throwError(() => new ApiError(error.status, message));
    }),
  );

// Both answers carry a technical English message that users should not see.
function messageFor(error: HttpErrorResponse): string {
  switch (error.status) {
    case HTTP_NOT_FOUND:
      return SERVER_UNREACHABLE_MESSAGE;
    case HTTP_TOO_MANY_REQUESTS:
      return TOO_MANY_ATTEMPTS_MESSAGE;
    default:
      return readServerMessage(error.error);
  }
}

function readServerMessage(body: unknown): string {
  const message = (body as { message?: unknown } | null)?.message;
  return typeof message === 'string' && message ? message : SERVER_UNREACHABLE_MESSAGE;
}
