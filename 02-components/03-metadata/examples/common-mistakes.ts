/**
 * Metadata mistakes, and one corrected component.
 *
 * Every incorrect snippet is commented out. They are illustrations of
 * forms the type checker or the Angular compiler rejects. They were not
 * compiled in this repository: the repository has no Angular project
 * and no installed compiler. The reasons cite the current Component API,
 * the NG1001 diagnostic, and the compiler's static-metadata rules.
 *
 * The class at the bottom is the corrected shape: an object literal
 * passed straight to `@Component`, with a string selector, a string
 * template, and the order's data on the instance.
 *
 * Educational reference. Not a runnable application.
 */

import { Component } from '@angular/core';

// Missing @Component.
// OrderSummaryPlain is a normal class. The Angular compiler has no
// metadata to read, so it does not treat the class as a component.
//
// export class OrderSummaryPlain {
//   orderReference = 'SO-10488';
// }

// Misspelled metadata property.
// The API field is `selector`. `selectors` is not a property of the
// metadata type, so a typed object literal is rejected as an excess
// property. The compiler never receives a selector under the wrong name.
//
// @Component({
//   selectors: 'order-summary',
//   template: '<p>Order SO-10488</p>',
// })
// export class MisspelledSelector {}

// Unsupported metadata property.
// `viewEncapsulation` is not a field. The styling policy is `encapsulation`.
// Inventing a nearby name does not configure the feature.
//
// @Component({
//   selector: 'order-summary',
//   template: '<p>Order SO-10488</p>',
//   viewEncapsulation: 'Emulated',
// })
// export class UnsupportedProperty {}

// Incorrect metadata value types.
// `selector` and `template` are strings. A number and a boolean do not
// satisfy the API, and the compiler cannot use them as a host name or
// as template text.
//
// @Component({
//   selector: 10488,
//   template: true,
// })
// export class WrongValueTypes {}

// Instance data written into the metadata object.
// `orderReference` is a fact about one order. It is not component
// configuration, and it is not a property of `@Component`. The reference
// belongs on the class. The template belongs in `template`.
//
// @Component({
//   selector: 'order-summary',
//   template: '<p>Order</p>',
//   orderReference: 'SO-10488',
// })
// export class MetadataConfusedWithState {}

// Unsupported expression where the compiler needs a static value.
// A call is not a form the metadata collector can fold into the template
// string. The compiler needs the template text while it builds the
// component definition. Compute the markup in the source as a string
// literal, or point `templateUrl` at a file.
//
// function orderTemplate(): string {
//   return '<p>Order SO-10488</p>';
// }
//
// @Component({
//   selector: 'order-summary',
//   template: orderTemplate(),
// })
// export class UnsupportedExpression {}

// A non-literal argument to @Component.
// NG1001: the current compiler accepts an object literal as the decorator
// argument. A variable, even one that holds an object of the right shape,
// is not that literal. Write the object inside the parentheses.
//
// const orderSummaryMetadata = {
//   selector: 'order-summary',
//   template: '<p>Order SO-10488</p>',
// };
//
// @Component(orderSummaryMetadata)
// export class NonLiteralArgument {}

@Component({
  selector: 'order-summary',
  template: '<p>Order SO-10488</p>',
})
export class OrderSummary {
  orderReference = 'SO-10488';
}
