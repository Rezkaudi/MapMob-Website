import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { EMPTY, catchError, pipe, switchMap, tap } from 'rxjs';
import { RequestStatus } from '../../../shared/models/request-status';
import { PrivacyPolicyRepository } from '../data/privacy-policy.repository';
import { PolicySection } from '../models/policy-section';

interface PrivacyPolicyState {
  readonly status: RequestStatus;
  readonly lastUpdated: string;
  readonly sections: readonly PolicySection[];
  readonly activeSectionId: string | null;
}

const initialState: PrivacyPolicyState = {
  status: 'idle',
  lastUpdated: '',
  sections: [],
  activeSectionId: null,
};

export const PrivacyPolicyStore = signalStore(
  withState(initialState),
  withComputed(({ status, sections }) => ({
    hasLoadFailed: computed(() => status() === 'error'),
    hasSections: computed(() => sections().length > 0),
  })),
  withMethods((store, repository = inject(PrivacyPolicyRepository)) => ({
    loadPolicy: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { status: 'loading' })),
        switchMap(() =>
          repository.getPolicy().pipe(
            tap((policy) =>
              patchState(store, {
                status: 'success',
                lastUpdated: policy.lastUpdated,
                sections: policy.sections,
                activeSectionId: policy.sections[0]?.id ?? null,
              }),
            ),
            catchError(() => {
              patchState(store, { status: 'error' });
              return EMPTY;
            }),
          ),
        ),
      ),
    ),
    /** Called while the reader scrolls, so the table of contents follows along. */
    showSection(sectionId: string): void {
      patchState(store, { activeSectionId: sectionId });
    },
  })),
  withHooks({
    onInit(store) {
      store.loadPolicy();
    },
  }),
);
