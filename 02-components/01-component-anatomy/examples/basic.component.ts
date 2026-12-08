/**
 * Minimum anatomy of an Angular component.
 *
 * Educational reference for a status region on an order desk.
 * This file is not part of a runnable application. Nothing instantiates
 * the class except Angular itself, and only after a real template
 * includes an <order-badge> host.
 *
 * A generated project would usually name this file order-badge.ts.
 * The .component. suffix is used here so the lesson files are easy to
 * tell apart. Angular recognizes the component from the decorator,
 * not from the file name.
 */

// TypeScript import. It brings the decorator into this file.
// It is not the metadata `imports` array, which is how a template
// is allowed to use other components.
import { Component } from '@angular/core';

// Marks the class as a component and stores the metadata Angular reads.
@Component({
  // Element name a parent writes in its template: <order-badge>.
  selector: 'order-badge',

  // The view, inline. A component has one template source.
  template: `<p>Ready to release</p>`,
})
export class OrderBadge {
  // The instance holds this region's data and behavior.
  // This badge's view is static, so the class has no fields yet.
}

// Incorrect: without @Component this is only a TypeScript class.
// Angular has no selector and no template, so it will not render a view.
// export class OrderBadge {
//   status = 'Ready to release';
// }
