/**
 * A subscription status that can be written in two shapes.
 *
 * Domain: enterprise SaaS. The same component accepts a custom
 * element or an attribute. The comma means "either alternative",
 * not "both conditions".
 *
 * Usage:
 * <saas-subscription-status></saas-subscription-status>
 * <p saas-subscription-status></p>
 *
 * An element that satisfies both alternatives, such as
 * <saas-subscription-status saas-subscription-status></saas-subscription-status>,
 * is still one element. Angular creates one instance of this component
 * for that element. A second alternative is not a second instance.
 *
 * Two different components matching that element would be a collision.
 * Two alternatives of this one selector are not.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'saas-subscription-status, [saas-subscription-status]',
  template: `
    <p>Subscription active</p>
  `,
})
export class SubscriptionStatus {}
