/**
 * The same order card, with the smallest metadata that makes it a component.
 *
 * Four pieces are visible, and they do different jobs:
 * - The import brings the Component decorator in from `@angular/core`.
 * - `@Component(...)` is the decorator invocation. It marks the class below.
 * - The object inside the parentheses is the metadata. It is configuration,
 *   written as a literal, not a value computed later.
 * - `export class OrderSummary` is the TypeScript class. Angular will
 *   construct an instance of it for each matching host.
 *
 * `template` is the field the compiler requires. `selector` is included
 * because a parent template places this card by writing `<order-summary>`.
 * The metadata type does not require a selector on every component.
 * Styles, `standalone`, `imports`, and `changeDetection` are omitted on
 * purpose. Each of those has a framework default, described in the lesson.
 *
 * Filename note: this repository uses order-summary-style names with a
 * `.component.ts` suffix for educational files. A new CLI project on the
 * 2025 file-name style would use `basic-metadata.ts` for the same class.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'order-summary',
  template: '<p>Order SO-10488</p>',
})
export class OrderSummary {}
