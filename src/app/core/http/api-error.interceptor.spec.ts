import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ApiError } from './api-error';
import {
  SERVER_UNREACHABLE_MESSAGE,
  TOO_MANY_ATTEMPTS_MESSAGE,
  apiErrorInterceptor,
} from './api-error.interceptor';

const URL = 'https://api.test/api/delete-account/request';

describe('apiErrorInterceptor', () => {
  let httpClient: HttpClient;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    httpClient = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('turns a failed call into an ApiError with the server message', async () => {
    const response = firstValueFrom(httpClient.post(URL, {})).catch((error: unknown) => error);

    http
      .expectOne(URL)
      .flush({ message: 'البريد غير مسجل' }, { status: 422, statusText: 'Unprocessable' });

    const error = (await response) as ApiError;
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(422);
    expect(error.message).toBe('البريد غير مسجل');
  });

  it('gives a plain message when the server sends none', async () => {
    const response = firstValueFrom(httpClient.post(URL, {})).catch((error: unknown) => error);

    http.expectOne(URL).flush('<html>', { status: 404, statusText: 'Not Found' });

    expect(((await response) as ApiError).message).toBe(SERVER_UNREACHABLE_MESSAGE);
  });

  it('hides the technical message when the address does not exist on the server', async () => {
    const response = firstValueFrom(httpClient.post(URL, {})).catch((error: unknown) => error);

    http
      .expectOne(URL)
      .flush(
        { message: 'The route api/delete-account/request could not be found.' },
        { status: 404, statusText: 'Not Found' },
      );

    expect(((await response) as ApiError).message).toBe(SERVER_UNREACHABLE_MESSAGE);
  });

  it('explains in Arabic that the person tried too many times', async () => {
    const response = firstValueFrom(httpClient.post(URL, {})).catch((error: unknown) => error);

    http
      .expectOne(URL)
      .flush({ message: 'Too Many Attempts.' }, { status: 429, statusText: 'Too Many Requests' });

    expect(((await response) as ApiError).message).toBe(TOO_MANY_ATTEMPTS_MESSAGE);
  });
});
