import { InjectionToken, Provider } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');

export function provideApiBaseUrl(): Provider {
  return { provide: API_BASE_URL, useValue: import.meta.env.NG_APP_API_BASE_URL };
}
