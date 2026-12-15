/**
 * Selector mistakes, kept out of the compiler's way.
 *
 * Every incorrect or discouraged snippet is commented out.
 * The exported component at the bottom is a corrected element
 * selector for an industrial sensor reading.
 *
 * The notes distinguish four situations:
 * - Invalid or unsupported selector syntax.
 * - Valid syntax that breaks a naming convention.
 * - Valid selectors whose match sets overlap.
 * - A valid selector that does not match a particular element.
 *
 * Nothing in this file was compiled. The repository has no
 * Angular dependencies.
 */

import { Component } from '@angular/core';

// Unsupported descendant combinator.
// The space is a CSS descendant combinator. Angular component
// selectors do not support combinators, so this text does not mean
// "a fin-transaction-summary inside a div".
//
// selector: 'div fin-transaction-summary'
//
// Corrected: name the host itself.
// selector: 'fin-transaction-summary'

// Unsupported child combinator.
//
// selector: 'div > fin-transaction-summary'
//
// Corrected:
// selector: 'fin-transaction-summary'

// Unsupported sibling combinators.
// `+` and `~` relate two elements. A component selector describes
// one host.
//
// selector: 'fin-transaction-summary + fin-transaction-summary'
// selector: 'button ~ .analytics-kpi-card'
//
// Corrected: one simple selector for the host.
// selector: 'fin-transaction-summary'

// Unsupported pseudo-class.
// :hover is a state the browser tracks. It is not a component selector.
//
// selector: 'button:hover'
//
// Corrected: match the button by type and attribute, without a state.
// selector: 'button[sec-review-access]'

// Unsupported pseudo-element.
// ::before is generated content, not a host element Angular can instantiate.
//
// selector: 'fin-transaction-summary::before'
//
// Corrected:
// selector: 'fin-transaction-summary'

// Unsupported attribute-value operator.
// Angular matches an exact value with `=`. Substring, prefix, suffix,
// and word operators are CSS syntax outside this subset.
//
// selector: 'button[type*="reset"]'
// selector: 'button[type^="res"]'
// selector: 'button[type$="set"]'
// selector: 'button[type~="reset"]'
//
// Corrected:
// selector: 'button[type="reset"]'

// Unsupported namespace selector.
//
// selector: 'svg|a'
//
// Corrected: match an element or attribute in the supported subset.
// selector: 'fin-transaction-summary'

// Incorrect capitalization.
// The string is not a combinator, and it still fails the intended match.
// Component selectors are case-sensitive, and a custom element name
// must not contain uppercase letters.
//
// selector: 'Fin-Transaction-Summary'
//
// This matches <Fin-Transaction-Summary>, not <fin-transaction-summary>.
// Corrected:
// selector: 'fin-transaction-summary'

// Missing or inconsistent prefix.
// `transaction-summary` can be a custom element name. In an application
// whose prefix is `fin-`, it drops the prefix the rest of the product uses.
// `app-transaction-summary` is a different prefix again.
// `ng-transaction-summary` uses the prefix Angular reserves.
//
// selector: 'transaction-summary'
// selector: 'app-transaction-summary'
// selector: 'ng-transaction-summary'
//
// Corrected for that financial application:
// selector: 'fin-transaction-summary'

// Overlapping selectors on one element.
// The strings differ. Both still match the same button, which is NG0300.
// These are valid selector forms used in an invalid combination.
//
// @Component({ selector: '[sec-review-access]', template: '<span>Review</span>' })
// export class ReviewByAttribute {}
//
// @Component({ selector: 'button[sec-review-access]', template: '<span>Review</span>' })
// export class ReviewByButton {}
//
// <button sec-review-access type="button"></button>
//
// Corrected: leave one component whose selector is the host you mean.
// selector: 'button[sec-review-access]'

// Two components declaring the same element selector.
// Also NG0300. Identical strings are the obvious form of the same overlap.
//
// @Component({ selector: 'fin-transaction-summary', template: '<p>Posted</p>' })
// export class PostedTransfer {}
//
// @Component({ selector: 'fin-transaction-summary', template: '<p>Pending</p>' })
// export class PendingTransfer {}

// Valid selector, wrong element in the template.
// `button[sec-review-access]` does not match an anchor.
// The selector is valid. The usage is not a match.
//
// selector: 'button[sec-review-access]'
// <a sec-review-access></a>
//
// Corrected usage:
// <button sec-review-access type="button"></button>

// Missing availability in the parent template.
// The selector is a custom element, and the parent template writes it,
// but the parent compilation does not have TransactionSummary available.
// That is NG8001 at compile time, or NG0304 if it reaches runtime.
// The fix is to make the component available to that template, or to
// correct a misspelling. Hiding the diagnostic is not a selector fix.
//
// template: '<fin-transaction-summary></fin-transaction-summary>'
//
// An attribute selector fails differently. A missing AppointmentAction
// on <button med-appointment-action type="button"></button> leaves a
// normal button. Angular does not treat the unknown attribute as an
// unknown element.

// Dynamic DOM changes are not selector matching.
// The class selector was either present in the compiled template or it
// was not. Adding the class later does not instantiate KpiCard.
//
// element.classList.add('analytics-kpi-card');
//
// Corrected: write the matching element in the template that is compiled.
// <div class="analytics-kpi-card"></div>

@Component({
  selector: 'iot-sensor-reading',
  template: `
    <article>
      <h2>Line sensor</h2>
      <p>Within range</p>
    </article>
  `,
})
export class SensorReading {}
