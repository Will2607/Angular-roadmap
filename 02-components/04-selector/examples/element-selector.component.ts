/**
 * A transaction summary identified by a custom element selector.
 *
 * Domain: FinTech. A banking workspace shows one settled transfer
 * as its own region. The selector is the element's name.
 *
 * Usage in a parent template:
 * <fin-transaction-summary></fin-transaction-summary>
 *
 * `fin-` is the prefix chosen for this financial application, not a
 * prefix invented for this one component. `transaction-summary` is the
 * region. The hyphen is required for a valid custom element name.
 *
 * The matching element is the host. Angular renders this template
 * inside that host. The parent does not restate the summary markup.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'fin-transaction-summary',
  template: `
    <article>
      <h2>SEPA transfer</h2>
      <p>Settled</p>
    </article>
  `,
})
export class TransactionSummary {}
