/**
 * A promotion region that must not be a button.
 *
 * Domain: e-commerce. Promotional copy can sit on a section or an
 * aside. A button that happens to carry the same attribute is a
 * control, and this component refuses that host.
 *
 * Selector: [commerce-promotion]:not(button)
 *
 * Matches:
 * <aside commerce-promotion></aside>
 * <section commerce-promotion></section>
 *
 * Does not match:
 * <button commerce-promotion type="button"></button>
 * <aside></aside>
 *
 * The attribute is the positive condition. :not(button) removes
 * button hosts. Other CSS pseudo-classes, including :hover, and
 * pseudo-elements, including ::before, are not supported.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: '[commerce-promotion]:not(button)',
  template: `
    <p>Seasonal offer</p>
  `,
})
export class Promotion {}
