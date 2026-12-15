/**
 * A subscription overview that composes a status component.
 *
 * Domain: enterprise SaaS. The overview describes the plan, the billing
 * cycle, and the renewal. The status is a separate component because it
 * is its own region. The template file writes the child's selector.
 *
 * `imports` lists SubscriptionStatus so the compiler can match that
 * selector while compiling this template. This lesson does not expand
 * that array beyond the child this template uses.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled. It is independent of earlier lessons.
 */

import { Component } from '@angular/core';
import { SubscriptionStatus } from './subscription-status.component';

@Component({
  selector: 'saas-subscription-overview',
  imports: [SubscriptionStatus],
  templateUrl: './subscription-overview.component.html',
})
export class SubscriptionOverview {}
