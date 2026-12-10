/**
 * An ordinary TypeScript class for one sales order.
 *
 * Scenario: a warehouse desk talks about order SO-10488 for Northwind
 * Traders. This file models that fact as a class and nothing more.
 *
 * TypeScript accepts the class. It can be constructed with `new`, and
 * its fields hold data. Angular does not treat it as a component.
 * Nothing in the file imports `@angular/core`, and nothing attaches
 * metadata to the class. The Angular compiler looks for a decorator
 * such as `@Component` when it decides which classes describe a region
 * of the screen. A class with no decorator is invisible to that search.
 *
 * Naming the class OrderSummary, or placing the file beside a template,
 * does not close the gap. Recognition comes from metadata the compiler
 * can read, not from the class name.
 *
 * Educational reference. Not a runnable application.
 */

export class OrderSummary {
  orderReference = 'SO-10488';
  customerName = 'Northwind Traders';
  status = 'Ready to pick';
}
