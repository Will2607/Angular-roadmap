/**
 * A payment summary with two inline stylesheets.
 *
 * Domain: FinTech. Both strings in `styles` belong to this component.
 * A string is one stylesheet. An array is several stylesheets for the
 * same component. It is not a list of HTML style attributes.
 *
 * The first string sets the summary border. The second sets the same
 * class's padding and repeats the border with a different color. Where
 * specificity is equal, later CSS wins. The array order is that source
 * order. Splitting strings can separate a temporary override from a
 * base rule. It does not scale as well as files once the CSS grows.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'fin-payment-summary',
  template: `
    <article class="payment-summary">
      <h2>Payment PAY-8831</h2>
      <p>EUR 420.00</p>
      <p>Card</p>
      <p>Authorized</p>
    </article>
  `,
  styles: [
    `
      .payment-summary {
        border: 1px solid #d0d7de;
        color: #1c2430;
      }
    `,
    `
      .payment-summary {
        border-color: #1c2430;
        padding: 1rem;
      }

      h2 {
        margin: 0 0 0.5rem;
        font-size: 1.125rem;
      }

      p {
        margin: 0.25rem 0;
      }
    `,
  ],
})
export class PaymentSummary {}
