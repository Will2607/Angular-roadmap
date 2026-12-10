/**
 * An account card on an operations dashboard, with several metadata fields.
 *
 * The class is still small. The object passed to `@Component` carries
 * the configuration a colleague needs in order to see what this region
 * is, what it renders, and which template dependencies it declares.
 * Each field below is introduced only far enough to show its job.
 * The lesson table is the index. Later roadmap topics cover selectors,
 * templates, styles, and imports in their own right.
 *
 * Omitted on purpose, because the current defaults already apply:
 * - `standalone` (standalone since Angular 19; set `false` only for an NgModule)
 * - `changeDetection` (OnPush since Angular 22)
 * - `encapsulation` (the compiler-option default, Emulated)
 * - `providers` and `viewProviders` (none registered by this component)
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  // Identification. A parent places this card with <account-summary>.
  selector: 'account-summary',

  // Presentation. One inline template. templateUrl would name a file
  // instead. The API accepts one of those sources, not both.
  template: `
    <article>
      <h2>Harbor and Co.</h2>
      <p>Account AC-20441</p>
      <p>North warehouse</p>
    </article>
  `,

  // Presentation. Inline CSS for this component's template.
  // styleUrl or styleUrls would point at files instead.
  styles: `
    article {
      border: 1px solid #d0d7de;
      padding: 1rem;
    }
  `,

  // Dependencies. Empty means this template uses no other component,
  // directive, or pipe. A parent that renders <account-summary> lists
  // AccountSummary in its own imports.
  imports: [],
})
export class AccountSummary {}
