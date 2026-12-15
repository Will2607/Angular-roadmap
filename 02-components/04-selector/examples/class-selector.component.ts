/**
 * A KPI card identified by a CSS class selector.
 *
 * Domain: data and analytics. The card is one metric on an operations
 * dashboard. The selector matches an element that has the class
 * `analytics-kpi-card`.
 *
 * Usage in a parent template:
 * <div class="analytics-kpi-card"></div>
 *
 * The class token is doing component matching here. A stylesheet can
 * use the same token for color and spacing. Those are different jobs,
 * and sharing the token makes it unclear which job a later edit serves.
 *
 * Adding the class from script or from a binding after the template
 * was compiled does not create this component. Matching already
 * happened against the template source.
 *
 * An element selector such as `analytics-kpi-card` is the clearer
 * default. The class form is shown so the matching rule is visible.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: '.analytics-kpi-card',
  template: `
    <article>
      <h2>Monthly active accounts</h2>
      <p>Trailing 30 days</p>
    </article>
  `,
})
export class KpiCard {}
