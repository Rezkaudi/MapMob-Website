import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CONTACT_DETAILS } from '../../../core/config/contact-details';
import { PrivacyPolicy } from '../models/privacy-policy';
import { PrivacyPolicyRepository } from './privacy-policy.repository';
import { buildPrivacyPolicy } from './privacy-policy.content';

/** Serves the design text. The Dashboard edits the policy, but the server has no public endpoint for it yet. */
@Injectable()
export class PrivacyPolicyStaticRepository implements PrivacyPolicyRepository {
  private readonly contactEmail = inject(CONTACT_DETAILS).email;

  getPolicy(): Observable<PrivacyPolicy> {
    return of(buildPrivacyPolicy(this.contactEmail));
  }
}
