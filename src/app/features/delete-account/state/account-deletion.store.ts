import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, Observable, catchError, exhaustMap, pipe, tap } from 'rxjs';
import { RequestStatus } from '../../../shared/models/request-status';
import { AccountDeletionRepository } from '../data/account-deletion.repository';
import { AccountDeletionRequest } from '../models/account-deletion-request';
import { DeletionStepName } from '../models/deletion-step-name';

interface AccountDeletionState {
  readonly step: DeletionStepName;
  readonly status: RequestStatus;
  readonly errorMessage: string | null;
  /** The details the code was sent for. The confirmation must repeat them. */
  readonly request: AccountDeletionRequest | null;
}

interface ServerCall {
  readonly send: () => Observable<void>;
  readonly onSuccess: Partial<AccountDeletionState>;
}

const initialState: AccountDeletionState = {
  step: 'details',
  status: 'idle',
  errorMessage: null,
  request: null,
};

export const AccountDeletionStore = signalStore(
  withState(initialState),
  withComputed(({ status, request }) => ({
    isSubmitting: computed(() => status() === 'loading'),
    email: computed(() => request()?.email ?? ''),
  })),
  withMethods((store, repository = inject(AccountDeletionRepository)) => {
    // One queue for all calls, so a resend and a confirmation never overlap.
    const runCall = rxMethod<ServerCall>(
      pipe(
        exhaustMap(({ send, onSuccess }) => {
          patchState(store, { status: 'loading', errorMessage: null });
          return send().pipe(
            tap(() => patchState(store, { status: 'success', ...onSuccess })),
            catchError((error: Error) => {
              patchState(store, { status: 'error', errorMessage: error.message });
              return EMPTY;
            }),
          );
        }),
      ),
    );

    function requestCode(request: AccountDeletionRequest): void {
      runCall({
        send: () => repository.requestCode(request),
        onSuccess: { step: 'code', request },
      });
    }

    return {
      requestCode,
      resendCode(): void {
        const request = store.request();
        if (request) {
          requestCode(request);
        }
      },
      confirmDeletion(code: string): void {
        const request = store.request();
        if (request) {
          runCall({
            send: () => repository.confirmDeletion(request, code),
            onSuccess: { step: 'done' },
          });
        }
      },
      editDetails(): void {
        patchState(store, { step: 'details', status: 'idle', errorMessage: null });
      },
    };
  }),
);
