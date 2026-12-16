/**
 * Commented styling mistakes, with a valid component at the end.
 *
 * Every incorrect block is a comment. The labels say whether the
 * failure is a framework error, a CSS error, or a maintainability
 * problem. The last class is the corrected pattern: one string for
 * `styles`, or one path for `styleUrl`, or an array of paths for
 * `styleUrls`.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

/*
 * Mistake: the metadata name is misspelled.
 * Framework error. Angular reads `styles`, `styleUrl`, and
 * `styleUrls`. `style` and `stylesheet` are not those properties.
 *
 * @Component({
 *   selector: 'saas-subscription-card',
 *   template: '<p class="plan">Operations plan</p>',
 *   style: '.plan { color: #1c2430; }',
 * })
 */

/*
 * Mistake: `styles` is not a CSS object.
 * Framework error. The property is a string or an array of strings.
 *
 * @Component({
 *   selector: 'fin-payment-summary',
 *   template: '<p class="amount">EUR 420.00</p>',
 *   styles: { amount: 'color: #1c2430' },
 * })
 */

/*
 * Mistake: `styleUrl` receives an array.
 * Framework error. One stylesheet is a string. Several stylesheets
 * use `styleUrls`.
 *
 * @Component({
 *   selector: 'sec-incident-panel',
 *   template: '<p>Contained</p>',
 *   styleUrl: ['./incident-panel.component.css'],
 * })
 */

/*
 * Mistake: `styleUrls` receives one string.
 * Framework error. The property is an array of strings, even when
 * the array holds a single path.
 *
 * @Component({
 *   selector: 'analytics-dashboard',
 *   template: '<p>EUR 1.2 million</p>',
 *   styleUrls: './analytics-dashboard.component.css',
 * })
 */

/*
 * Mistake: both file properties are set.
 * Framework error. The compiler reports that @Component cannot
 * define both `styleUrl` and `styleUrls`.
 *
 * @Component({
 *   selector: 'analytics-dashboard',
 *   template: '<p>EUR 1.2 million</p>',
 *   styleUrl: './analytics-dashboard.component.css',
 *   styleUrls: ['./analytics-dashboard-layout.css'],
 * })
 *
 * Corrected: keep only the array.
 *
 * @Component({
 *   selector: 'analytics-dashboard',
 *   template: '<p>EUR 1.2 million</p>',
 *   styleUrls: [
 *     './analytics-dashboard.component.css',
 *     './analytics-dashboard-layout.css',
 *   ],
 * })
 */

/*
 * Mistake: the stylesheet does not exist.
 * Framework error at build time. The path must name a file the
 * compiler can read.
 *
 * @Component({
 *   selector: 'sec-incident-panel',
 *   template: '<p>Contained</p>',
 *   styleUrl: './missing-panel.component.css',
 * })
 */

/*
 * Mistake: the relative path leaves the component directory.
 * Framework error when the file is not there. `styleUrl` is resolved
 * from the component file, as `templateUrl` is.
 *
 * @Component({
 *   selector: 'sec-incident-panel',
 *   template: '<p>Contained</p>',
 *   styleUrl: './styles/incident-panel.component.css',
 * })
 *
 * Corrected, when the CSS sits beside the class:
 *
 * styleUrl: './incident-panel.component.css'
 */

/*
 * Mistake: an HTML style attribute is treated as component CSS.
 * Conceptual error. `style=""` on an element is a presentation hint
 * in the markup. The `styles` metadata is a stylesheet Angular
 * associates with the component. The browser applies both, but they
 * are not the same mechanism.
 *
 * template: '<p style="color: #1c2430">Settled</p>'
 *
 * Corrected: keep the rule in component CSS and use a class.
 *
 * template: '<p class="status">Settled</p>'
 * styles: '.status { color: #1c2430; }'
 */

/*
 * Mistake: component styles are assumed to style the whole application.
 * Conceptual error under the default scoping. Those styles are
 * associated with the component's template. A global stylesheet is a
 * separate, explicitly registered file.
 */

/*
 * Mistake: component styles are assumed to beat every global rule.
 * CSS error in expectation. Angular does not guarantee that. Cascade,
 * specificity, importance, and source order still decide the winner.
 *
 * A global rule:
 * .status { color: #1c2430; }
 *
 * A component rule of equal specificity does not automatically win
 * because it was written closer to the template.
 */

/*
 * Mistake: `!important` is used to win a conflict.
 * Maintainability problem, and a cascade problem. Importance beats
 * ordinary declarations and is hard to override later.
 *
 * .status { color: #1c2430 !important; }
 *
 * Corrected: give the intended rule the specificity it needs, or
 * remove the competing declaration.
 *
 * .transaction-status .status { color: #1c2430; }
 */

/*
 * Mistake: a large stylesheet is pasted into `styles`.
 * Maintainability problem, not a compiler error. Inline CSS fits a
 * small component. A long set of rules belongs in a file.
 */

/*
 * Mistake: SCSS is expected to run in the browser.
 * CSS error. The browser applies CSS. Sass variables and nesting
 * must be compiled first, and only when the application build is
 * configured for that preprocessor. This repository is not.
 *
 * $text: #1c2430;
 * .status { color: $text; }
 */

/*
 * Mistake: indented Sass syntax is placed in a CSS file.
 * CSS error. A `.css` file is CSS. The indented Sass syntax is a
 * different source language.
 *
 * .status
 *   color: #1c2430
 *
 * Corrected CSS:
 *
 * .status {
 *   color: #1c2430;
 * }
 */

/*
 * Mistake: the same border color is copied into every component.
 * Maintainability problem. A shared custom property, defined in a
 * registered global stylesheet, keeps the token in one place.
 *
 * .card { border-color: #d0d7de; }
 *
 * Corrected, once the token exists:
 *
 * .card { border-color: var(--fin-color-border); }
 */

/*
 * Mistake: a Sass variable is treated as a CSS custom property.
 * Conceptual error. `$space` exists only while Sass compiles. It
 * does not inherit at runtime. `--space` is a custom property the
 * browser inherits and can read with `var()`.
 */

/*
 * Mistake: `::ng-deep` is used to pierce component styling.
 * Discouraged. The Angular styling guide says the team strongly
 * discourages new use of `::ng-deep`. It remains for compatibility.
 * New styles should stay with the component that owns the elements.
 *
 * :host ::ng-deep .status { color: #1c2430; }
 */

@Component({
  selector: 'fin-payment-summary',
  template: '<p class="amount">EUR 420.00</p>',
  styles: `
    .amount {
      margin: 0;
      color: #1c2430;
      font-weight: 600;
    }
  `,
})
export class PaymentSummary {}
