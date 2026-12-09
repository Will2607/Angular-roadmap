/**
 * A small account region, ready to be placed on another component.
 *
 * Scenario: the morning operations desk shows which customer account
 * the shift is working. The account card is its own component because
 * the desk and the account are different regions.
 *
 * The template is inline and static. This file exists to be imported
 * by dashboard.component.ts. It does not fetch data and it does not
 * talk to its parent.
 *
 * Filename note: this lesson uses account-summary.component.ts so the
 * educational set matches the rest of the repository. The current CLI
 * default would name the same class's file account-summary.ts.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'account-summary',
  template: `
    <article>
      <h2>Harbor and Co.</h2>
      <p>Account AC-20441</p>
      <p>North warehouse</p>
    </article>
  `,
})
export class AccountSummary {}
