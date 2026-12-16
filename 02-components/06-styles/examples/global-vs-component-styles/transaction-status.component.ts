/**
 * A transaction status whose own stylesheet uses shared tokens.
 *
 * Domain: FinTech. styleUrl points at this component's CSS. The
 * neighboring global-styles.css defines the custom properties this
 * component reads. Naming that file does not include it. A real
 * application lists it in the workspace build styles array. The
 * lesson shows that snippet in Markdown, not in a configuration file.
 *
 * Under the default scoping, these component rules are associated
 * with this component's template. They are not automatically global.
 * They also do not automatically beat every global rule. The cascade
 * still applies.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'fin-transaction-status',
  template: `
    <article class="transaction-status">
      <h2>Transaction TRX-20481</h2>
      <p>Settled</p>
    </article>
  `,
  styleUrl: './transaction-status.component.css',
})
export class TransactionStatus {}
