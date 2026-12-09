/**
 * A dashboard that renders an account summary.
 *
 * Scenario: the operations desk is a page-level component. Its job is
 * to arrange the regions of the morning shift. One of those regions is
 * the account card defined in account-summary.component.ts.
 *
 * Integration is three steps, and all three are required:
 * 1. Import the child class from its file.
 * 2. List that class in this component's imports metadata.
 * 3. Write the child's selector in this template.
 *
 * The markup is static. Nothing is passed into the account card.
 *
 * Educational reference. Not a runnable application.
 * These two files do not depend on the manual-creation example.
 */

import { Component } from '@angular/core';
import { AccountSummary } from './account-summary.component';

@Component({
  selector: 'dashboard',

  // AccountSummary must be listed here before its selector can be used.
  // An empty imports array would leave <account-summary> unmatched.
  imports: [AccountSummary],

  template: `
    <section>
      <h1>Operations desk</h1>
      <p>Open work for the morning shift.</p>
      <account-summary />
    </section>
  `,

  // Incorrect: the tag is present, but the child class is not imported
  // into this component, so Angular has no component for that tag.
  // imports: [],
  // template: `
  //   <section>
  //     <h1>Operations desk</h1>
  //     <account-summary />
  //   </section>
  // `,
})
export class Dashboard {}
