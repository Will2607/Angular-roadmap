/**
 * Security actions that match only when every condition is true.
 *
 * Domain: cybersecurity and digital identity. Reviewing an access
 * grant is a button, and it is a specific button. The selector
 * concatenates the element type and the attribute. Both must be
 * present on the same element. This is not a descendant combinator:
 * nothing is being searched inside another element.
 *
 * Usage:
 * <button sec-review-access type="button"></button>
 *
 * Matches: a button that carries sec-review-access.
 * Does not match: <a sec-review-access></a>
 * Does not match: <button type="button"></button>
 *
 * FormResetAction shows the other attribute form Angular supports:
 * an exact value with `=`. `button[type="reset"]` matches
 * <button type="reset"></button> and does not match
 * <button type="button"></button>. Operators such as *= and ^=
 * are CSS attribute operators. They are not part of this subset.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'button[sec-review-access]',
  template: '<span>Review access</span>',
})
export class ReviewAccess {}

@Component({
  // Exact attribute value. The value is case-sensitive.
  selector: 'button[type="reset"]',
  template: '<span>Reset review form</span>',
})
export class ReviewFormReset {}
