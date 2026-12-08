/**
 * A component whose template and styles live in neighboring files.
 *
 * Scenario: an account panel. The markup and the CSS are large enough
 * to deserve their own files. This class keeps the behavior and the
 * metadata that points at those files.
 *
 * templateUrl and styleUrl are relative to this file's directory.
 * They name external.component.html and external.component.css, which
 * sit beside this file in the lesson. A generated project would more
 * often use customer-account.ts, customer-account.html, and
 * customer-account.css. The connection is the metadata, not the suffix.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'customer-account',

  // One template, stored outside the class file.
  templateUrl: 'external.component.html',

  // One stylesheet for that template. styleUrl is the current form
  // for a single file. styleUrls remains available when there are several.
  styleUrl: 'external.component.css',

  // Incorrect: a second template source. Supply template or templateUrl, not both.
  // template: `<p>Account</p>`,
})
export class CustomerAccount {
  // Facts the external template presents.
  accountName = 'Harbor and Co.';
  accountNumber = 'AC-20441';
  branch = 'North warehouse';
}
