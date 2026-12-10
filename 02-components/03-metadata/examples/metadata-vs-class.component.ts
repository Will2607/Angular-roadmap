/**
 * Configuration on the decorator, and state on the instance.
 *
 * The metadata object is declarative. It describes the order card the
 * same way for every instance: which host element, which markup, which
 * styles. It does not hold SO-10488. That reference is a fact about one
 * order, so it lives on the class as a typed field.
 *
 * `releaseForPicking` is imperative logic for one instance. It reads
 * that instance's fields and returns a result. It is not metadata, and
 * this lesson does not bind it to the template or to a user event.
 * A rule shared by every screen would belong in another application
 * layer, not in this component's decorator and not necessarily on this
 * class either.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'order-summary',
  styles: `
    article {
      border: 1px solid #d0d7de;
      padding: 1rem;
    }
  `,
  template: `
    <article>
      <h2>Order SO-10488</h2>
      <p>Northwind Traders</p>
      <p>Ready to pick</p>
    </article>
  `,
})
export class OrderSummary {
  // Per-instance state. Another card on the same desk would have its own.
  orderReference: string = 'SO-10488';
  customerName: string = 'Northwind Traders';

  // Per-instance behavior. The metadata object has no method slot for this.
  releaseForPicking(): string {
    return `${this.orderReference} for ${this.customerName} is released for picking.`;
  }
}
