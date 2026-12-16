/**
 * A subscription card styled with one inline stylesheet.
 *
 * Domain: enterprise SaaS. The card names the Operations plan.
 * The CSS lives in the metadata as one string. A template literal
 * lets that string contain the newlines a stylesheet needs.
 *
 * `styles` accepts a string or an array of strings. This component
 * uses one string because the card has one small set of rules.
 * Those rules are component styles, not a style attribute on an
 * element. The browser still applies the resulting CSS.
 *
 * A short card can keep its CSS here. A larger view is easier to
 * maintain in a file named by styleUrl.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'saas-subscription-card',
  template: `
    <article class="subscription-card">
      <h2>Operations plan</h2>
      <p>Annual billing</p>
      <p>Renews 1 March 2027</p>
    </article>
  `,
  styles: `
    .subscription-card {
      border: 1px solid #d0d7de;
      border-radius: 6px;
      padding: 1rem;
      max-width: 24rem;
      color: #1c2430;
      font-family: "Segoe UI", sans-serif;
    }

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1.125rem;
    }

    p {
      margin: 0.25rem 0;
    }
  `,
})
export class SubscriptionCard {}
