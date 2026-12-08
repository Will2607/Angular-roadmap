/**
 * A component whose template and styles are written in its metadata.
 *
 * Scenario: a card on a wholesale order desk. The region is small, so
 * the class, the HTML, and the CSS can be read in one file.
 *
 * Educational reference. Not a runnable application.
 * In a generated project the file would usually be named order-summary.ts.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'order-summary',

  // Inline template. The same view could move to a file via templateUrl.
  // Do not set both. Angular accepts one template source.
  template: `
    <article>
      <h2>{{ reference }}</h2>
      <p>{{ customer }}</p>
      <p>{{ status }}</p>
    </article>
  `,

  // Inline styles for this component's template.
  styles: `
    article {
      border: 1px solid #d0d7de;
      padding: 1rem;
    }

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1.1rem;
    }
  `,
})
export class OrderSummary {
  // Facts this card presents. The template reads them.
  // The brace syntax in the template is not unpacked in this lesson.
  // The anatomical point is the direction: the view presents the instance.
  reference = 'SO-10488';
  customer = 'Lumen Retail';
  status = 'Picked';
}
