/**
 * The status region nested in a subscription overview.
 *
 * Domain: enterprise SaaS. The overview template places this component
 * by writing saas-subscription-status. This file does not know which
 * parent uses it. The template is static.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'saas-subscription-status',
  template: '<p>Active</p>',
})
export class SubscriptionStatus {}
