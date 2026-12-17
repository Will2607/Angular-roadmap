# Imports

## What is the imports property?

The `imports` property is part of the metadata of a standalone Angular component.

Its purpose is to specify which components, directives, pipes and NgModules are available for use inside the component's template.

Consider an e-commerce application with a `ProductCardComponent` and a `ProductCatalogComponent`.

The catalog needs to display product cards. However, Angular does not automatically make every component in the application available to every template.

The catalog must explicitly import the product card:

```typescript
@Component({
  selector: 'app-product-catalog',
  imports: [ProductCardComponent],
  template: '<app-product-card />'
})
export class ProductCatalogComponent {}
```

By adding `ProductCardComponent` to `imports`, we tell Angular that its selector can be used inside the catalog's template.

Without this configuration, Angular would not recognize the product card selector in that template.

## Why does Angular use imports?

In enterprise applications, hundreds or thousands of components may exist across different business features.

For example, a banking application may contain components related to:

- Accounts.
- Transactions.
- Payments.
- Loans.
- Fraud prevention.

A transaction summary does not need access to every component in the banking application.

It only needs the components, directives and pipes that its own template actually uses.

The `imports` property allows developers to express these dependencies explicitly.

This makes it easier to understand what a component needs to render its interface without having to inspect the entire application.

## What is a template dependency?

A template dependency is an Angular feature that a component needs to use inside its HTML template.

For example:

```html
<app-transaction-summary />
```

This template depends on a component.

```html
<p>{{ 250 | currency:'USD' }}</p>
```

This template depends on the `CurrencyPipe`.

```html
<p [ngClass]="{'active': true}">
  System operational
</p>
```

This template depends on the `NgClass` directive.

Each dependency must be available to Angular when it processes the template.

The set of Angular components, directives and pipes available to a template is known as its compilation scope.

In a standalone component, the `imports` property establishes this scope.

## What can be included in imports?

The `imports` property accepts:

| Dependency | Purpose |
| --- | --- |
| Standalone components | Render other components inside a template. |
| Standalone directives | Add behaviour to existing elements. |
| Standalone pipes | Transform values for display. |
| NgModules | Make their exported components, directives and pipes available. |

A service cannot be registered as a template dependency through this property.

Services are handled by Angular's dependency injection system, which is a separate mechanism.

## Importing standalone components

Consider an enterprise SaaS application with a subscription status component:

```typescript
@Component({
  selector: 'app-subscription-status',
  template: '<p>Subscription active</p>'
})
export class SubscriptionStatusComponent {}
```

We want to display the subscription status inside a billing summary:

```typescript
@Component({
  selector: 'app-billing-summary',
  imports: [SubscriptionStatusComponent],
  template: `
    <h2>Billing Summary</h2>
    <app-subscription-status />
  `
})
export class BillingSummaryComponent {}
```

Angular performs the following operations:

1. Reads the metadata of `BillingSummaryComponent`.
2. Identifies `SubscriptionStatusComponent` in its imports.
3. Recognizes the child component's selector in the template.
4. Creates and renders the child component when the parent view is rendered.

The subscription component does not need to be declared in an NgModule because it is standalone.

These examples assume Angular 19 or later, where standalone components are the default.

## Importing multiple components

A component can have more than one template dependency.

Consider an AI monitoring dashboard:

```typescript
@Component({
  selector: 'app-ai-dashboard',
  imports: [
    ModelStatusComponent,
    ModelPerformanceComponent
  ],
  template: `
    <h1>AI Monitoring Dashboard</h1>
    <app-model-status />
    <app-model-performance />
  `
})
export class AiDashboardComponent {}
```

Both imported components are available inside the dashboard's template.

This is useful when building complex interfaces by combining smaller components with separate responsibilities.

The dashboard coordinates the interface, while each child component handles its own presentation.

## TypeScript import vs Angular imports

Although their names are similar, they perform different tasks.

### TypeScript import

```typescript
import { InvoiceComponent } from './invoice.component';
```

This statement makes the exported `InvoiceComponent` class accessible inside the current TypeScript file.

It does not automatically make its selector available inside an Angular template.

### Angular imports

```typescript
@Component({
  selector: 'app-invoice-dashboard',
  imports: [InvoiceComponent],
  template: '<app-invoice />'
})
export class InvoiceDashboardComponent {}
```

This configuration makes the imported component available to the Angular template.

When components are defined in separate files, both mechanisms are generally required.

```typescript
import { Component } from '@angular/core';
import { InvoiceComponent } from './invoice.component';

@Component({
  selector: 'app-invoice-dashboard',
  imports: [InvoiceComponent],
  template: '<app-invoice />'
})
export class InvoiceDashboardComponent {}
```

| TypeScript import | Angular imports |
| --- | --- |
| Part of the TypeScript language. | Part of Angular component metadata. |
| Makes an exported symbol accessible in a file. | Makes an Angular dependency available to a template. |
| Usually written at the beginning of a file. | Written inside the component decorator. |
| Can import classes, functions, constants and types. | Accepts supported Angular template dependencies and NgModules. |

If two components are defined in the same TypeScript file, a TypeScript import between them is unnecessary.

However, Angular still needs the dependency in its metadata imports array.

## Importing standalone directives

A directive adds behaviour to an existing HTML element.

For example, Angular provides the `NgClass` directive, which allows developers to add or remove CSS classes.

Consider a cybersecurity monitoring panel:

```typescript
import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-system-status',
  imports: [NgClass],
  template: `
    <p [ngClass]="{'operational': true}">
      All systems operational
    </p>
  `,
  styles: `
    .operational {
      color: green;
    }
  `
})
export class SystemStatusComponent {}
```

There are two different imports in this example:

- The TypeScript import makes the `NgClass` class accessible.
- The Angular imports array makes the directive available to the template.

Without adding `NgClass` to the Angular imports array, Angular would not recognize the directive in this example.

For simple CSS class changes, Angular also provides native class binding syntax that does not require the NgClass directive.

Directives and data binding will be studied separately in later lessons.

## Importing standalone pipes

A pipe transforms a value into another representation that can be displayed in a template.

For example, a FinTech application may need to display a numeric amount as currency.

Angular provides the `CurrencyPipe` for this purpose.

```typescript
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-payment-amount',
  imports: [CurrencyPipe],
  template: `
    <p>{{ 250 | currency:'USD' }}</p>
  `
})
export class PaymentAmountComponent {}
```

With the default English (United States) locale, the expected result is:

```text
$250.00
```

The numeric value has not changed. The pipe only changes how that value is presented.

By including `CurrencyPipe` in imports, Angular recognizes the `currency` pipe inside the template.

Standalone pipes can be imported individually when a component needs them.

The detailed implementation and behaviour of pipes belong to a later lesson.

## Importing NgModules

Standalone components can also import NgModules.

This is particularly useful when working with existing enterprise applications or libraries that expose functionality through modules.

Consider an appointment component in an existing healthcare application:

```typescript
@Component({
  selector: 'app-appointment',
  standalone: false,
  template: '<p>Medical appointment confirmed</p>'
})
export class AppointmentComponent {}
```

The component belongs to the following module:

```typescript
@NgModule({
  declarations: [AppointmentComponent],
  exports: [AppointmentComponent]
})
export class AppointmentModule {}
```

A new standalone component can use it by importing the module:

```typescript
@Component({
  selector: 'app-clinic-dashboard',
  imports: [AppointmentModule],
  template: `
    <h1>Clinic Dashboard</h1>
    <app-appointment />
  `
})
export class ClinicDashboardComponent {}
```

The appointment component is not standalone, so the clinic dashboard imports `AppointmentModule` rather than importing `AppointmentComponent` directly.

The module makes the appointment component available through its exports array.

If the module did not export the appointment component, the clinic dashboard would not be able to use its selector through that module.

## CommonModule vs individual imports

Angular provides an NgModule called `CommonModule`, which exports commonly used directives and pipes.

For example, a component that uses both `NgClass` and `CurrencyPipe` can import CommonModule:

```typescript
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-summary',
  imports: [CommonModule],
  template: `
    <p [ngClass]="{'approved': true}">
      {{ 750 | currency:'USD' }}
    </p>
  `
})
export class PaymentSummaryComponent {}
```

Alternatively, a standalone component can import only the specific dependencies it needs:

```typescript
import {
  NgClass,
  CurrencyPipe
} from '@angular/common';

@Component({
  selector: 'app-payment-summary',
  imports: [NgClass, CurrencyPipe],
  template: `
    <p [ngClass]="{'approved': true}">
      {{ 750 | currency:'USD' }}
    </p>
  `
})
export class PaymentSummaryComponent {}
```

Both approaches are valid.

| CommonModule | Individual imports |
| --- | --- |
| Provides a collection of commonly used Angular features. | Provides only the explicitly listed dependencies. |
| Convenient when several exported features are required. | Makes individual template dependencies more visible. |
| Imports a broader template scope. | Establishes a more specific template scope. |

Individual imports make dependencies easier to identify.

However, they do not automatically guarantee a smaller JavaScript bundle. The final bundle also depends on the compiler, build optimizations and the application's dependency graph.

Modern built-in control flow blocks such as `@if` and `@for` do not require CommonModule.

## Are imports shared between components?

No. Component-level imports do not automatically become available to the templates of other components.

Consider a logistics application:

```typescript
@Component({
  selector: 'app-delivery-status',
  template: '<p>Delivered</p>'
})
export class DeliveryStatusComponent {}
```

```typescript
@Component({
  selector: 'app-shipment-summary',
  imports: [DeliveryStatusComponent],
  template: '<app-delivery-status />'
})
export class ShipmentSummaryComponent {}
```

```typescript
@Component({
  selector: 'app-logistics-dashboard',
  imports: [ShipmentSummaryComponent],
  template: '<app-shipment-summary />'
})
export class LogisticsDashboardComponent {}
```

The logistics dashboard can display the shipment summary.

The shipment summary can display the delivery status because it imports that component.

However, the logistics dashboard cannot use the delivery status selector directly in its own template unless that dependency is also made available to it.

Importing `ShipmentSummaryComponent` does not automatically expose all of its private template dependencies.

Each standalone component has its own template scope.

This principle helps maintain clear dependency boundaries between components.

## Imports vs providers

These properties have different responsibilities.

```typescript
@Component({
  imports: [TransactionSummaryComponent],
  providers: [TransactionService],
  template: '<app-transaction-summary />'
})
export class TransactionsComponent {}
```

The imports array makes the transaction summary component available to the template.

The providers array configures the transaction service for Angular's dependency injection system.

| imports | providers |
| --- | --- |
| Configures template dependencies. | Configures dependency injection. |
| Used for components, directives, pipes and NgModules. | Used for services and other injectable dependencies. |
| Determines what Angular can recognize in a template. | Determines what dependencies can be resolved through an injector. |

Importing an NgModule can also make its configured providers available through Angular's dependency injection system.

Nevertheless, component-level imports and providers are not interchangeable.

Providers will be studied in the next lesson.

## Common mistakes

### 1. Forgetting an Angular import

```typescript
// Incorrect: the component is not in imports.
@Component({
  selector: 'app-dashboard',
  template: '<app-product-card />'
})
export class DashboardComponent {}
```

Angular does not recognize the product card in the template.

The correct approach is:

```typescript
@Component({
  selector: 'app-dashboard',
  imports: [ProductCardComponent],
  template: '<app-product-card />'
})
export class DashboardComponent {}
```

This type of mistake can cause the NG8001 compilation error.

### 2. Importing a non-standalone component directly

```typescript
// Incorrect: AppointmentComponent is not standalone.
imports: [AppointmentComponent]
```

Instead, import the NgModule that declares and exports it:

```typescript
imports: [AppointmentModule]
```

### 3. Adding a service to imports

```typescript
// Incorrect
imports: [PaymentService]
```

A service is not a template dependency.

Services are configured through Angular's dependency injection mechanisms.

### 4. Using component-level imports in a non-standalone component

```typescript
// Incorrect
@Component({
  standalone: false,
  imports: [ProductCardComponent],
  template: '<app-product-card />'
})
export class CatalogComponent {}
```

A non-standalone component obtains its template scope through the NgModule that declares it.

The dependency must be configured in that NgModule, or the component must be converted to standalone.

### 5. Keeping unused imports

```typescript
@Component({
  imports: [
    CurrencyPipe,
    DatePipe,
    NgClass
  ],
  template: '<p>{{ 250 | currency }}</p>'
})
export class PaymentComponent {}
```

Only CurrencyPipe is used in this template.

DatePipe and NgClass are unnecessary dependencies.

The preferred configuration is:

```typescript
imports: [CurrencyPipe]
```

Angular can report unused standalone imports through its NG8113 extended diagnostic.

Removing unused imports improves readability and can reduce unnecessary compilation work.

## Recommended practices

- Import only the dependencies that the component needs.
- Prefer standalone components for new Angular development.
- Use clear and descriptive dependency names.
- Keep imports organized and easy to understand.
- Distinguish TypeScript imports from Angular metadata imports.
- Avoid adding services to component imports.
- Remove unused imports.
- Do not assume imported component dependencies are automatically available to their parents.
- Import existing NgModules when their exported functionality is needed.
- Fix missing dependencies instead of suppressing template compilation errors.

## Summary

The imports property establishes which Angular dependencies are available to a standalone component's template.

It allows developers to combine components, directives, pipes and existing NgModules explicitly.

This improves dependency visibility and makes component composition easier to understand.

The fundamental rule is simple:

If a standalone component's template needs another Angular component, directive or pipe, that dependency must be available through its imports configuration.