import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, catchError, exhaustMap, pipe, tap } from 'rxjs';
import { RequestStatus } from '../../../shared/models/request-status';
import { AccountDeletionRepository } from '../data/account-deletion.repository';
import { AccountDeletionRequest } from '../models/account-deletion-request';

interface AccountDeletionState {
  readonly status: RequestStatus;
  readonly errorMessage: string | null;
}

const initialState: AccountDeletionState = { status: 'idle', errorMessage: null };

export const AccountDeletionStore = signalStore(
  withState(initialState),
  withComputed(({ status }) => ({
    isSubmitting: computed(() => status() === 'loading'),
    hasSucceeded: computed(() => status() === 'success'),
  })),
  withMethods((store, repository = inject(AccountDeletionRepository)) => ({
    submitRequest: rxMethod<AccountDeletionRequest>(
      pipe(
        exhaustMap((request) => {
          patchState(store, { status: 'loading', errorMessage: null });
          return repository.requestDeletion(request).pipe(
            tap(() => patchState(store, { status: 'success' })),
            catchError((error: Error) => {
              patchState(store, { status: 'error', errorMessage: error.message });
              return EMPTY;
            }),
          );
        }),
      ),
    ),
  })),
);
