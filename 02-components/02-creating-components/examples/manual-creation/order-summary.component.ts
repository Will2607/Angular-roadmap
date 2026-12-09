/**
 * An order-summary component created by hand.
 *
 * Scenario: a warehouse desk needs a card for one sales order. The card
 * shows a reference, a customer, and a status. That region is this
 * component's whole responsibility.
 *
 * The name OrderSummary describes the region. The selector order-summary
 * is the element a parent will write. The three files share that base
 * name so the set is obvious in a directory listing.
 *
 * These filenames follow this repository's educational convention
 * (order-summary.component.ts). A project on the current CLI default,
 * the 2025 file-name style, would use order-summary.ts, order-summary.html,
 * and order-summary.css for the same component. The suffix is a naming
 * choice. The decorator is what makes the class a component.
 *
 * A generated project often prefixes the selector with the workspace
 * prefix, producing app-order-summary when the prefix is app. This
 * lesson omits that prefix so the example stays easy to read.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  // The host element. A parent places this card by writing <order-summary>.
  selector: 'order-summary',

  // The view lives in the neighboring HTML file. One template source.
  templateUrl: './order-summary.component.html',

  // The card's appearance lives in the neighboring CSS file.
  styleUrl: './order-summary.component.css',

  // Incorrect: a second template source. Use template or templateUrl.
  // template: `<p>Order SO-10488</p>`,
})
export class OrderSummary {
  // Behavior that belongs to this card would be written here.
  // The view in this lesson is static, so the class has no fields yet.
}
