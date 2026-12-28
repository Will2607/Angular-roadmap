
# 03.01. Module Architecture

## 1. What is an NgModule?

An NgModule is an Angular mechanism for organizing related application
elements and configuring their dependencies.

An NgModule is represented by a TypeScript class decorated with
`@NgModule`.

It tells Angular:

- Which components, directives and pipes belong together.
- Which external template dependencies are available to those elements.
- Which elements can be used by other modules.
- Which dependencies can be obtained through dependency injection.
- Which root components should be initialized when bootstrapping
  a module-based application.

An NgModule is not a visual element.

Unlike a component, it does not have an HTML template, a CSS selector
or styles.

Its responsibility is architectural rather than visual.

---

## 2. Why do NgModules exist?

Imagine developing a digital banking platform with the following
functionalities:

- Authentication.
- Customer accounts.
- Transactions.
- Credit cards.
- Payments.
- Security.
- Notifications.

Each functionality may contain several components, services,
directives and pipes.

As the application grows, organizing these elements without clear
boundaries becomes increasingly difficult.

Before standalone components were introduced, NgModules were
Angular's primary mechanism for grouping related functionality
and configuring the relationships between application elements.

A module-based banking application could be organized like this:

    AppModule
    |
    |-- AuthenticationModule
    |
    |-- AccountsModule
    |
    |-- TransactionsModule
    |
    |-- PaymentsModule
    |
    |-- SecurityModule

Each module represents a logical area of responsibility.

For example, PaymentsModule may contain:

- PaymentSummaryComponent
- PaymentFormComponent
- PaymentConfirmationComponent
- PaymentService

This organization makes it easier to identify which elements
participate in the payment functionality.

However, an NgModule does not automatically enforce every
architectural or business boundary. Developers must still design
those boundaries correctly.

---

## 3. NgModule structure

The `@NgModule` decorator accepts a configuration object.

Conceptually, its most important properties are:

```typescript
@NgModule({
  declarations: [],
  imports: [],
  exports: [],
  providers: [],
  bootstrap: []
})
export class ExampleModule {}
```

Each property has a different responsibility.

| Property | Responsibility |
| --- | --- |
| declarations | Defines the non-standalone declarables owned by the module |
| imports | Makes external template dependencies available and can bring in provider configuration |
| exports | Exposes selected template elements to consumers |
| providers | Registers dependencies with Angular's injection system |
| bootstrap | Identifies components to initialize when the root module is bootstrapped |

Not every module needs all five properties.

For example, a module containing reusable UI components usually
does not need a bootstrap property.

An NgModule containing only dependency providers may not require
any component declarations.

---

## 4. Declarations

The `declarations` property identifies the non-standalone components,
directives and pipes that belong to an NgModule.

Consider a healthcare application:

```typescript
@NgModule({
  declarations: [
    PatientSummaryComponent,
    AppointmentCalendarComponent,
    AppointmentDetailsComponent
  ]
})
export class AppointmentsModule {}
```

Angular understands that these three components belong to the
same module.

Consequently, their templates can reference one another,
provided that the selectors and other template requirements
are correct.

For example, AppointmentDetailsComponent can include
PatientSummaryComponent in its template without importing
that component individually.

The NgModule already establishes their relationship.

### Important rules

A declarable must belong to only one NgModule.

A component cannot be declared independently in multiple
NgModules.

Services must not be placed in declarations because they are
not template elements. Explicit service registration belongs
in providers.

### Modern Angular requirement

Starting with Angular 19, components, directives and pipes
are standalone by default.

Therefore, when declaring a component in an NgModule,
modern Angular requires the component to explicitly specify:

```typescript
@Component({
  selector: 'app-patient-summary',
  standalone: false,
  template: '<p>Patient summary</p>'
})
export class PatientSummaryComponent {}
```

The `standalone: false` property indicates that this component
depends on an NgModule for its template scope.

---

## 5. Imports

The `imports` property gives an NgModule access to external
template dependencies.

Consider the following architecture:

    CustomerModule
          |
          | imports
          v
    SharedUiModule

SharedUiModule contains reusable interface elements:

- StatusBadgeComponent
- LoadingIndicatorComponent
- EmptyStateComponent

CustomerModule needs one or more of these elements in its
component templates.

The relationship can be configured as follows:

```typescript
@NgModule({
  declarations: [CustomerDetailsComponent],
  imports: [SharedUiModule]
})
export class CustomerModule {}
```

CustomerDetailsComponent can now use the elements that
SharedUiModule exposes through its exports.

Notice that importing SharedUiModule does not automatically
make every element inside it available.

Only its public template elements become accessible.

### What can an NgModule import?

Modern Angular permits an NgModule to import:

- Other NgModules.
- Standalone components.
- Standalone directives.
- Standalone pipes.

For example:

```typescript
@NgModule({
  declarations: [CustomerDetailsComponent],
  imports: [
    SharedUiModule,
    StandaloneStatusComponent
  ]
})
export class CustomerModule {}
```

A non-standalone component cannot be directly imported like
a standalone component.

Instead, the consumer must import the NgModule that exports it.

Imports can also contribute dependency providers, but provider
availability follows Angular's injector rules rather than
template visibility rules.

---

## 6. Exports

The `exports` property identifies the template elements that
an NgModule exposes to its consumers.

Consider the following module:

```typescript
@NgModule({
  declarations: [
    StatusBadgeComponent,
    InternalStatusIconComponent
  ],
  exports: [
    StatusBadgeComponent
  ]
})
export class SharedUiModule {}
```

Both components belong to SharedUiModule.

However, only StatusBadgeComponent is exposed to other
modules through the template API.

### Internal visibility

Components declared in SharedUiModule can use:

- StatusBadgeComponent.
- InternalStatusIconComponent.

### External visibility

A different module importing SharedUiModule can use:

- StatusBadgeComponent.

It cannot directly use InternalStatusIconComponent in its
templates because that component was not exported.

StatusBadgeComponent can nevertheless render the internal
icon in its own template. Its consumer does not need direct
access to that internal component.

This allows a module to expose a small, stable interface
while keeping implementation details internal.

### Real-world scenario: FinTech

A payment interface might expose a PaymentSummaryComponent.

Internally, that component could use:

- PaymentRiskIndicatorComponent.
- InternalPaymentStatusComponent.
- PaymentFormattingComponent.

Other application areas may only need PaymentSummaryComponent.

Excluding the internal components from the NgModule's exports
helps keep the public template API small.

This is a template visibility boundary, not a security boundary.

It does not independently prevent TypeScript code from importing
a class or accessing application data.

---

## 7. Imports do not automatically become exports

Consider three modules:

    AppModule
        |
        | imports
        v
    BillingModule
        |
        | imports
        v
    SharedUiModule

BillingModule can use the template elements exported by
SharedUiModule.

However, AppModule does not automatically receive access to
those elements simply because it imports BillingModule.

For AppModule to use the shared components directly, it must:

- Import SharedUiModule itself; or
- Import a module that explicitly re-exports SharedUiModule
  or the relevant elements.

For example:

```typescript
@NgModule({
  imports: [SharedUiModule],
  exports: [SharedUiModule]
})
export class BillingModule {}
```

This makes the public template elements of SharedUiModule
available to the consumers of BillingModule.

The important distinction is:

- Imports establish what a module can use.
- Exports establish what other consumers can use through it.

---

## 8. Providers

The providers property registers dependencies with Angular's
dependency injection system.

A provider tells Angular how to obtain a value or an object
when application code requests that dependency.

For example:

```typescript
@NgModule({
  declarations: [PaymentSummaryComponent],
  providers: [PaymentStatusService]
})
export class PaymentsModule {}
```

The PaymentStatusService registration allows Angular to
provide an instance of that service through the relevant
injector.

A component could request it using:

```typescript
private readonly paymentStatusService =
  inject(PaymentStatusService);
```

Angular resolves the dependency instead of requiring the
component to construct the service manually.

### Important distinction: Providers vs declarations

| Declarations | Providers |
| --- | --- |
| Associates template elements with a module | Registers injectable dependencies |
| Components, directives and pipes | Services, configuration values and other dependencies |
| Affects template compilation | Affects dependency resolution |

### Provider scope

NgModules should not be understood as completely isolated
containers of service instances.

When modules are imported eagerly into a module-based
application, their provider registrations generally
participate in the same application-level injector.

Therefore, registering a service in PaymentsModule does
not necessarily make that service private to PaymentsModule.

Angular's injector hierarchy determines which consumers
can obtain the service and whether they share an instance.

Creating a new NgModule does not automatically create an
independent service instance for each of its components.

Dependency injection and injector hierarchy will be studied
in detail in their corresponding roadmap sections.

---

## 9. Two different types of scope

This is an important architectural distinction.

An NgModule participates in two different mechanisms.

### Template compilation scope

This determines which Angular components, directives and
pipes can be referenced in a component's template.

It is primarily established through:

- declarations
- imports
- exports

### Dependency injection scope

This determines which injectable dependencies can be
resolved by application elements.

It is established through provider configuration and
Angular's injector hierarchy.

For example:

    PaymentsModule
    |
    |-- PaymentSummaryComponent
    |-- PaymentDetailsComponent
    |-- PaymentStatusService

The components participate in the module's template scope.

The service participates in dependency injection.

Angular does not make a service available through the
NgModule's exports array.

Likewise, registering a component as a provider does not
make its selector available in a template.

The two mechanisms solve different problems.

---

## 10. Root module

In a traditional module-based Angular application, the root
module acts as the initial application configuration.

By convention, it is usually named AppModule.

Its responsibilities commonly include:

- Declaring the non-standalone root component.
- Importing the browser infrastructure.
- Connecting application-level modules.
- Registering application-level providers when necessary.
- Identifying the component that Angular should initialize first.

A simplified AppModule looks like this:

```typescript
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    PaymentsModule,
    AccountsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

AppModule acts as a central composition point.

It connects the necessary application modules and specifies
AppComponent as the root component.

AppModule should not contain all business logic or every
component in the application.

Its primary purpose is to compose and initialize the
application.

---

## 11. Bootstrap

Bootstrapping is the process of initializing an Angular
application and rendering its initial component or components.

In a module-based application, Angular can initialize the
root module through:

```typescript
platformBrowser().bootstrapModule(AppModule);
```

Angular examines AppModule's configuration, prepares the
required application infrastructure and initializes the
components listed in its bootstrap array.

For example:

```typescript
bootstrap: [AppComponent]
```

Suppose the root component has the following selector:

```typescript
selector: 'app-root'
```

The application's HTML normally contains a corresponding
host element:

```html
<app-root></app-root>
```

Angular uses this host element to render the root component.

The application initialization can be understood as:

    Browser loads the application
                 |
                 v
    Angular initializes AppModule
                 |
                 v
    Application dependencies are configured
                 |
                 v
    Angular initializes AppComponent
                 |
                 v
    AppComponent renders its template
                 |
                 v
    Other components are rendered as needed

The bootstrap property is normally associated with the
application's root NgModule.

Ordinary modules are imported as dependencies rather than
independently bootstrapped.

---

## 12. BrowserModule and CommonModule

These two Angular modules are frequently encountered in
traditional Angular applications.

### BrowserModule

BrowserModule provides infrastructure required by a
module-based application running in the browser.

It also makes common Angular template functionality
available through its re-exports.

BrowserModule should be imported by the root NgModule.

```typescript
@NgModule({
  imports: [BrowserModule]
})
export class AppModule {}
```

It should not be repeatedly imported by ordinary modules.

### CommonModule

CommonModule provides common Angular directives and pipes.

An ordinary NgModule may import CommonModule when its
components need those template elements.

```typescript
@NgModule({
  declarations: [InvoiceSummaryComponent],
  imports: [CommonModule]
})
export class BillingModule {}
```

CommonModule does not initialize the browser application.

Modern Angular template control flow, such as @if and @for,
does not need CommonModule simply to use that syntax.

Import CommonModule when its exported directives or pipes
are actually required.

| BrowserModule | CommonModule |
| --- | --- |
| Browser application infrastructure | Common template functionality |
| Used by the root browser NgModule | Used where its template exports are needed |
| Re-exports CommonModule | Does not initialize the browser application |

---

## 13. TypeScript modules vs NgModules

The word "module" has different meanings in TypeScript
and Angular.

### TypeScript module

A TypeScript file becomes a module when it uses module
syntax such as import or export.

```typescript
export class InvoiceService {}
```

Another file can access that class through a TypeScript import.

```typescript
import { InvoiceService } from './invoice.service';
```

This is a programming language mechanism.

It allows files to reference exported declarations.

### Angular NgModule

An NgModule defines Angular-specific configuration.

```typescript
@NgModule({
  providers: [InvoiceService]
})
export class BillingModule {}
```

This is a framework mechanism.

It tells Angular how to configure part of the application.

### Why the difference matters

Importing a component into a TypeScript file does not
automatically make that component available in an Angular
template.

For a standalone component, Angular must receive the
appropriate component import configuration.

For a non-standalone component, Angular must resolve it
through the relevant NgModule template scope.

A TypeScript export and an NgModule export are not the
same operation.

| TypeScript module system | Angular NgModule system |
| --- | --- |
| import and export statements | @NgModule metadata |
| Language-level references | Framework-level configuration |
| Makes exported declarations accessible to source code | Defines template visibility and dependency configuration |

---

## 14. Traditional architecture vs standalone architecture

Historically, Angular applications were organized around
NgModules.

### Traditional architecture

    AppModule
    |
    |-- AppComponent
    |
    |-- PaymentsModule
    |   |
    |   |-- PaymentSummaryComponent
    |   |-- PaymentFormComponent
    |
    |-- AccountsModule
        |
        |-- AccountsComponent
        |-- AccountDetailsComponent

A component's template dependencies are typically
configured through its owning NgModule.

### Standalone architecture

    AppComponent
    |
    |-- PaymentSummaryComponent
    |
    |-- AccountsComponent
    |
    |-- Other standalone components

Standalone components can declare their own template
dependencies directly.

```typescript
@Component({
  selector: 'app-dashboard',
  imports: [AccountSummaryComponent],
  template: '<app-account-summary />'
})
export class DashboardComponent {}
```

Angular can initialize a standalone root component without
requiring AppModule:

```typescript
bootstrapApplication(DashboardComponent);
```

This reduces the need for NgModule metadata when composing
an application.

### Important clarification

Standalone architecture does not mean that applications
should stop organizing files into business domains.

A standalone banking application can still contain separate
accounts, payments and security directories.

The difference is how Angular configures their components
and dependencies.

Business organization remains necessary even when NgModules
are not required.

---

## 15. Interoperability between NgModules and standalone components

Existing applications do not necessarily need to migrate
all their components at the same time.

Angular supports both approaches working together.

### NgModule consuming a standalone component

```typescript
@NgModule({
  imports: [StandaloneNotificationComponent]
})
export class NotificationModule {}
```

The standalone component is imported rather than declared.

### Standalone component consuming an NgModule

```typescript
@Component({
  imports: [BillingModule],
  template: '<app-invoice-summary />'
})
export class SupportDashboardComponent {}
```

In this example, BillingModule exports InvoiceSummaryComponent.

The standalone consumer can use that exported component
without having to convert it into a standalone component first.

### Real-world scenario

A large healthcare platform may have been originally
developed using NgModules.

The engineering team introduces a new standalone dashboard
while continuing to reuse existing module-based components.

This interoperability is valuable when modernizing large
applications incrementally.

---

## 16. Traditional vs modern Angular

| Characteristic | NgModule architecture | Standalone architecture |
| --- | --- | --- |
| Component ownership | Non-standalone declarables belong to NgModules | Components do not require an owning NgModule |
| Template dependencies | Configured through NgModule metadata | Configured directly in component imports |
| Application startup | bootstrapModule() | bootstrapApplication() |
| Application-level providers | Root module and imported provider configuration | ApplicationConfig and provider APIs |
| Metadata | NgModule and component metadata | Primarily component metadata and application configuration |
| Typical use | Existing module-based applications | New Angular applications |
| Interoperability | Can import standalone elements | Can import existing NgModules |

NgModules remain supported, but Angular recommends standalone
components for new development.

Learning NgModules is particularly important for engineers
working with existing enterprise codebases, internal
libraries and gradual framework migrations.

---

## 17. Common mistakes

### Declaring standalone components

Incorrect:

```typescript
// @NgModule({
//   declarations: [StandaloneStatusComponent]
// })
// export class InvalidModule {}
```

Standalone components belong in imports, not declarations.

### Declaring a component in multiple modules

A non-standalone component must not belong to more than
one NgModule.

Declare it once and expose it through the appropriate
exports when other modules need it.

### Importing a non-standalone component directly

Import the NgModule that exports the component instead.

A TypeScript import statement alone does not establish
template visibility.

### Forgetting exports

Declaring a component does not make it accessible to
every other module.

Export it when consumers need to use it directly.

### Assuming services are private to an NgModule

The providers configuration follows the injector hierarchy.

An NgModule is not automatically an isolated dependency
injection container.

### Importing BrowserModule in ordinary modules

BrowserModule belongs in the root browser NgModule.

Use CommonModule when ordinary modules require its
template functionality.

### Creating NgModules unnecessarily

A new standalone component does not require an NgModule
simply because it belongs to an application domain.

Choose the architecture appropriate to the existing
application and modern Angular recommendations.

---

## 18. Key takeaways

- An NgModule describes Angular-specific configuration.
- NgModules do not render user interfaces themselves.
- Declarations establish ownership of non-standalone declarables.
- Imports establish access to external template dependencies.
- Exports expose selected elements to consumers.
- Providers configure dependency injection.
- Template visibility and dependency injection scope are different.
- The root NgModule coordinates startup in a traditional
  module-based application.
- TypeScript modules and Angular NgModules solve different problems.
- Standalone components can coexist with NgModule-based components.
- Standalone architecture is the recommended approach for new
  Angular development.

The main purpose of understanding module architecture is to
recognize how Angular organizes application elements, establishes
visibility and configures dependencies.
