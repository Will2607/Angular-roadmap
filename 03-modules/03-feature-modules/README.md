
# 03.03. Feature Modules

## 1. What is a Feature Module?

A Feature Module is an NgModule that organizes the code responsible
for a specific application functionality or business capability.

It is not a different type of Angular decorator.

A Feature Module uses the same @NgModule decorator as any other
Angular module.

What makes it a Feature Module is its architectural responsibility.

For example, in a digital banking application:

- AccountsModule manages account-related interfaces.
- PaymentsModule manages payment-related interfaces.
- TransactionsModule manages transaction history.
- SecurityModule manages security-related functionality.

Each module groups application elements that contribute to the
same business functionality.

A Feature Module answers the following question:

Which application functionality is this part of the code
responsible for?

---

## 2. Why do Feature Modules exist?

Imagine a banking application containing 200 components.

If all those components are declared in AppModule, the root
module eventually becomes responsible for organizing every
application functionality.

The application could have a structure like this:

    AppModule
    |
    |-- LoginComponent
    |-- RegistrationComponent
    |-- AccountBalanceComponent
    |-- AccountDetailsComponent
    |-- PaymentFormComponent
    |-- PaymentConfirmationComponent
    |-- TransactionHistoryComponent
    |-- SecuritySettingsComponent
    |-- NotificationComponent
    |-- ... many other components

Although this organization can technically work, it becomes
increasingly difficult to maintain as the application grows.

Developers may struggle to identify:

- Which components belong to a particular functionality.
- Which files need to change when a business requirement changes.
- Which functionality depends on another.
- Which components should be shared.
- Which responsibilities belong to each development team.

Feature Modules help address these problems by dividing the
application into smaller, focused areas.

An improved module-based architecture could look like this:

    AppModule
    |
    |-- AuthenticationModule
    |
    |-- AccountsModule
    |
    |-- PaymentsModule
    |
    |-- TransactionsModule
    |
    |-- SecurityModule

Each module has a recognizable purpose.

When a new payment requirement is introduced, developers
can immediately identify PaymentsModule as the relevant
area of the application.

---

## 3. Feature Modules and business capabilities

A feature represents something the application allows
its users or operators to accomplish.

It should normally correspond to a recognizable
application responsibility.

### Digital banking

| Feature | Responsibility |
| --- | --- |
| Accounts | Viewing and managing bank accounts |
| Payments | Processing and managing payments |
| Transactions | Reviewing financial activity |
| Security | Managing account security settings |

### Healthcare

| Feature | Responsibility |
| --- | --- |
| Patients | Managing patient information |
| Appointments | Scheduling medical consultations |
| Medical records | Reviewing patient medical records |
| Billing | Managing healthcare charges and invoices |

### E-commerce

| Feature | Responsibility |
| --- | --- |
| Catalog | Browsing available products |
| Cart | Managing selected products |
| Checkout | Completing purchases |
| Orders | Reviewing and tracking orders |

### Cybersecurity

| Feature | Responsibility |
| --- | --- |
| Threat monitoring | Reviewing security threats |
| Incident management | Managing security incidents |
| Access management | Managing permissions and access |
| Audit logs | Reviewing security-related activity |

The objective is to organize code according to what
the application does, rather than only according to
the technical type of each file.

---

## 4. Anatomy of a Feature Module

Consider a payment management functionality.

A Feature Module might contain:

    payments/
    |
    |-- payments.module.ts
    |
    |-- payment-overview/
    |   |-- payment-overview.component.ts
    |
    |-- payment-method/
    |   |-- payment-method.component.ts
    |
    |-- payment-confirmation/
    |   |-- payment-confirmation.component.ts
    |
    |-- payment.service.ts
    |
    |-- payment.model.ts

Each element contributes to the payment functionality.

The NgModule configuration could look like this:

```typescript
@NgModule({
  declarations: [
    PaymentOverviewComponent,
    PaymentMethodComponent,
    PaymentConfirmationComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    PaymentOverviewComponent
  ]
})
export class PaymentsModule {}
```

The module groups related template elements and
configures the dependencies they require.

Only PaymentOverviewComponent is exported because
it represents the public entry point of the feature
in this example.

The internal components remain available to other
components within PaymentsModule.

Services and models can also belong to the feature
directory, but they do not belong in declarations.

---

## 5. Root Modules vs Feature Modules

The root module and Feature Modules use the same
Angular decorator.

However, they have different responsibilities.

### Root Module

The root module is responsible for composing and
initializing a traditional module-based application.

It commonly contains:

- The application's root component.
- Browser infrastructure.
- Application-level provider configuration.
- Imports for the features that need to be available.

### Feature Module

A Feature Module is responsible for a particular
application functionality.

It commonly contains:

- Components associated with that functionality.
- Required template dependencies.
- Feature-specific provider configuration when needed.
- Selected public template elements.

### Comparison

| Root Module | Feature Module |
| --- | --- |
| Coordinates application initialization | Organizes a specific functionality |
| Usually named AppModule | Named according to the business capability |
| Imports BrowserModule | May import CommonModule when needed |
| Usually configures bootstrap | Normally does not configure bootstrap |
| Connects application functionality | Implements a focused responsibility |

A Feature Module should not independently initialize
the entire browser application.

It participates in the application through the
appropriate composition mechanism.

---

## 6. Feature Modules vs Shared Modules

A Feature Module implements a particular business
functionality.

A Shared Module provides reusable template functionality
that can be consumed by multiple areas of the application.

For example:

    AppModule
    |
    |-- AccountsModule
    |       |
    |       --> SharedUiModule
    |
    |-- PaymentsModule
    |       |
    |       --> SharedUiModule
    |
    |-- TransactionsModule
            |
            --> SharedUiModule

SharedUiModule might contain:

- StatusBadgeComponent.
- LoadingIndicatorComponent.
- EmptyStateComponent.
- ConfirmationDialogComponent.
- Reusable formatting pipes.

These elements are not necessarily associated with
one particular business feature.

### Example

A status badge can be reused to represent:

- A confirmed medical appointment.
- An approved payment.
- A delivered shipment.
- An active customer subscription.

The badge should not need to understand the complete
business rules of every feature that uses it.

It should receive the information required to display
the appropriate status.

### Important distinction

| Feature Module | Shared Module |
| --- | --- |
| Business-specific functionality | Reusable functionality |
| Owns a particular feature | Supports multiple features |
| May contain domain-specific logic | Usually contains generic or cross-feature elements |
| Examples: PaymentsModule, OrdersModule | Examples: SharedUiModule, FormattingModule |

A Shared Module should not become a container for
every component or service that developers cannot
classify.

Shared functionality should have a clear purpose.

---

## 7. Core Modules

Some traditional Angular applications use a CoreModule
to organize application-wide infrastructure.

For example:

    core/
    |
    |-- core.module.ts
    |-- logging.service.ts
    |-- configuration.service.ts
    |-- authentication.service.ts

CoreModule is an architectural convention.

Angular does not require every application to have one.

Its purpose is commonly to centralize infrastructure
that is intended to support the application as a whole.

The three organizational concepts can be understood
as follows:

| Module category | Responsibility |
| --- | --- |
| Root Module | Composes and initializes the application |
| Feature Module | Implements specific business functionality |
| Shared Module | Provides reusable elements |
| Core Module | Organizes application-wide infrastructure when useful |

Modern Angular applications can configure application-wide
providers without creating a CoreModule.

Therefore, CoreModule is primarily a convention that
developers may encounter in existing codebases, rather
than a mandatory requirement.

---

## 8. Public interfaces and internal implementation

A well-designed Feature Module should expose only
the template elements that external consumers need.

Consider the following feature:

    PaymentsModule
    |
    |-- PaymentOverviewComponent
    |-- PaymentDetailsComponent
    |-- PaymentRiskIndicatorComponent
    |-- PaymentConfirmationComponent

Suppose another application area only needs to display
the payment overview.

The module configuration can expose only that component:

```typescript
@NgModule({
  declarations: [
    PaymentOverviewComponent,
    PaymentDetailsComponent,
    PaymentRiskIndicatorComponent,
    PaymentConfirmationComponent
  ],
  exports: [
    PaymentOverviewComponent
  ]
})
export class PaymentsModule {}
```

The other three components remain internal to the
NgModule's template scope.

This makes the public interface smaller and easier
to understand.

Other application areas do not need to know how
PaymentOverviewComponent is internally implemented.

The payments team can modify internal components
without requiring every consumer to change how it
uses the public component.

### Important limitation

NgModule exports control Angular template visibility.

They do not enforce complete source-code isolation,
data privacy or application security.

A developer may still be able to import an exported
TypeScript class directly from its source file.

Architectural boundaries also require clear conventions
and disciplined dependency management.

---

## 9. High cohesion

Cohesion describes how closely related the responsibilities
inside a particular part of the application are.

A Feature Module has high cohesion when its internal
elements contribute to the same meaningful functionality.

Consider PaymentsModule.

A cohesive module might contain:

- PaymentOverviewComponent.
- PaymentFormComponent.
- PaymentConfirmationComponent.
- Payment validation logic.
- Payment-related data models.

All these elements contribute to payment functionality.

A poorly organized PaymentsModule might contain:

- PaymentFormComponent.
- CustomerProfileComponent.
- ProductSearchComponent.
- MedicalAppointmentComponent.

These components belong to unrelated functionalities.

Their presence in the same module makes its purpose
difficult to understand.

### Recommendation

Group application elements because their responsibilities
are related, not merely because they were created by
the same developer or use similar technical code.

High cohesion makes a feature easier to understand,
maintain and modify.

---

## 10. Low coupling

Coupling describes how strongly one part of the
application depends on another.

Some dependencies are necessary.

For example, a payment feature may need information
about a customer's selected bank account.

However, the payment feature should not unnecessarily
depend on the internal implementation of the accounts
feature.

Consider this architecture:

    PaymentsModule
          |
          v
    AccountsModule

This relationship may be reasonable when PaymentsModule
needs functionality deliberately exposed by AccountsModule.

Now consider the following relationship:

    PaymentsModule <----> AccountsModule

Both modules directly depend on each other.

This bidirectional relationship can lead to circular
dependencies and increase maintenance complexity.

### Practical implications

Excessive coupling makes it more difficult to:

- Modify one feature without affecting others.
- Test functionality independently.
- Understand dependencies.
- Change internal implementations safely.

Prefer explicit and necessary dependencies through
well-defined interfaces.

The objective is not to eliminate every relationship
between features.

The objective is to avoid dependencies that expose
unnecessary implementation details.

---

## 11. Organizing code by technical type vs feature

There are two common ways developers organize application
source files.

### Organization by technical type

    app/
    |
    |-- components/
    |   |-- payment-form.component.ts
    |   |-- account-summary.component.ts
    |   |-- order-details.component.ts
    |
    |-- services/
    |   |-- payment.service.ts
    |   |-- account.service.ts
    |   |-- order.service.ts
    |
    |-- models/
        |-- payment.model.ts
        |-- account.model.ts
        |-- order.model.ts

With this structure, files belonging to the same
functionality are distributed across several directories.

When modifying payment functionality, a developer may
need to navigate through the components, services and
models directories.

### Organization by feature

    app/
    |
    |-- payments/
    |   |-- payments.module.ts
    |   |-- payment-form/
    |   |-- payment-confirmation/
    |   |-- payment.service.ts
    |   |-- payment.model.ts
    |
    |-- accounts/
    |   |-- accounts.module.ts
    |   |-- account-summary/
    |   |-- account.service.ts
    |   |-- account.model.ts
    |
    |-- orders/
    |   |-- orders.module.ts
    |   |-- order-details/
    |   |-- order.service.ts
    |   |-- order.model.ts
    |
    |-- shared/
        |-- ui/

In this structure, related files are located together.

When modifying payment functionality, the developer
can focus on the payments directory.

Angular's modern style guide recommends organizing
application directories around feature areas.

The exact size and internal organization of each
feature should depend on its actual complexity.

---

## 12. Feature-specific services

A feature may contain services responsible for
operations associated with its business functionality.

For example:

    payments/
    |
    |-- payment-overview/
    |-- payment-confirmation/
    |-- payment.service.ts

PaymentService may contain operations such as:

- Retrieving payment information.
- Preparing a payment request.
- Interpreting a payment response.

Keeping this service close to the payment functionality
helps developers understand its purpose.

However, file placement does not determine Angular's
dependency injection scope.

A service located inside the payments directory is
not automatically restricted to payment components.

Likewise, registering a service in an eagerly imported
Feature Module does not guarantee that only that
feature can access it.

Dependency availability and service instance lifetimes
depend on Angular's injector configuration.

We will study those mechanisms in their corresponding
roadmap sections.

---

## 13. Feature Modules and application performance

A common misconception is that creating a Feature Module
automatically improves application loading performance.

Organizing an application into Feature Modules improves
its logical structure.

However, it does not automatically cause those modules
to be downloaded separately.

For example:

```typescript
@NgModule({
  imports: [
    BrowserModule,
    AccountsModule,
    PaymentsModule,
    ReportsModule
  ]
})
export class AppModule {}
```

The application explicitly imports these modules as
part of its initial composition.

The existence of separate NgModule classes does not,
by itself, create independently downloaded JavaScript
bundles.

Code splitting and deferred loading require additional
loading mechanisms and appropriate build configuration.

These concepts will be covered separately in the
Lazy Loading Modules topic.

For now, remember:

- Feature Modules describe organizational boundaries.
- Lazy loading describes when application code is loaded.

They are related architectural decisions, but they
are not the same concept.

---

## 14. Feature architecture with Standalone Components

Modern Angular recommends standalone components for
new application development.

Does this mean Feature Modules are no longer relevant
as an architectural concept?

No.

It means Angular no longer requires an NgModule to
organize components belonging to a feature.

Consider a traditional implementation:

    payments/
    |
    |-- payments.module.ts
    |-- payment-overview.component.ts
    |-- payment-confirmation.component.ts
    |-- payment.service.ts

The corresponding standalone architecture could be:

    payments/
    |
    |-- payment-overview/
    |   |-- payment-overview.ts
    |
    |-- payment-confirmation/
    |   |-- payment-confirmation.ts
    |
    |-- payment.service.ts
    |-- payment.model.ts

The payments functionality still has its own directory,
responsibilities and boundaries.

The main difference is that standalone components
manage their template dependencies directly.

```typescript
@Component({
  selector: 'app-payment-overview',
  standalone: true,
  imports: [
    PaymentDetailsComponent
  ],
  template: `
    <h2>Payments</h2>
    <app-payment-details />
  `
})
export class PaymentOverviewComponent {}
```

There is no PaymentsModule declaration.

The feature still exists as an organizational
and business capability.

### Important terminology

A Feature Module is technically an NgModule
organized around application functionality.

A standalone feature is an architectural grouping
that does not require an NgModule.

Both approaches support feature-oriented architecture,
but their Angular configuration is different.

---

## 15. Traditional vs standalone feature architecture

| Characteristic | Feature NgModule | Standalone feature |
| --- | --- | --- |
| Organizes business responsibilities | Yes | Yes |
| Requires @NgModule | Yes | No |
| Component dependencies | Module metadata | Individual component imports |
| Template visibility | NgModule declarations and exports | Explicit component imports |
| Feature directories | Recommended | Recommended |
| Appropriate for new development | Mainly existing module-based applications | Recommended |
| Can coexist with the other approach | Yes | Yes |

The business boundaries should remain meaningful even
when the application changes its technical architecture.

Migrating from NgModules to standalone components
does not require abandoning the application's existing
feature organization.

---

## 16. Choosing appropriate feature boundaries

Consider a SaaS management platform with the
following application capabilities:

- Subscription management.
- Invoice management.
- User administration.
- Usage analytics.
- Notification preferences.

A sensible feature structure could be:

    app/
    |
    |-- subscriptions/
    |-- invoices/
    |-- user-administration/
    |-- usage-analytics/
    |-- notification-preferences/
    |-- shared/

Each directory represents a meaningful business
capability.

However, not every individual component requires
its own feature.

For example, the following structure is probably
too fragmented for a simple application:

    payment-button-module/
    payment-label-module/
    payment-icon-module/
    payment-title-module/

These elements can normally belong to a broader
payment feature or to a reusable UI area.

The correct level of modularity depends on the
application's size, business requirements and
expected evolution.

Creating more modules does not automatically
produce a better architecture.

---

## 17. Common architectural mistakes

### 1. Creating a single module for the entire application

All application components and dependencies are
placed in AppModule.

Problem:

The root module becomes responsible for unrelated
functionalities and grows unnecessarily.

Solution:

Separate meaningful business capabilities into
focused features.

### 2. Creating a module for every small component

Every button, label or minor component receives
its own feature module.

Problem:

The architecture becomes fragmented and difficult
to navigate.

Solution:

Choose feature boundaries according to meaningful
application responsibilities.

### 3. Exporting every internal component

All feature components are exposed to consumers.

Problem:

Other application areas become dependent on
internal implementation details.

Solution:

Expose only the components that external consumers
actually need.

### 4. Creating a large, unstructured SharedModule

Unrelated UI elements, business services and feature
logic are placed in a single shared module.

Problem:

SharedModule becomes difficult to understand and
introduces unnecessary cross-feature dependencies.

Solution:

Keep shared functionality focused and independent
of feature-specific responsibilities.

### 5. Introducing circular feature dependencies

Two features directly depend on each other's
internal implementations.

Problem:

The features become difficult to modify and
reason about independently.

Solution:

Define clearer dependency boundaries and expose
only the required interfaces.

### 6. Assuming Feature Modules automatically enable lazy loading

Developers create separate modules and assume they
will be downloaded independently.

Problem:

Organizational structure and loading behavior
are different concerns.

Solution:

Configure loading explicitly when appropriate.

### 7. Creating NgModules unnecessarily in standalone applications

Developers introduce an NgModule for every new
business capability even though all components
are standalone.

Problem:

Additional framework configuration is introduced
without a clear requirement.

Solution:

Maintain feature-oriented organization through
directories and standalone components.

---

## 18. Best practices

- Organize features around recognizable application
  responsibilities.
- Keep related components, models and services together.
- Prefer high cohesion and low coupling.
- Expose a small and intentional public interface.
- Keep reusable UI elements independent of feature logic.
- Avoid unnecessary cross-feature dependencies.
- Avoid placing business logic inside the root module.
- Do not confuse directory organization with dependency
  injection scope.
- Do not confuse logical modularity with lazy loading.
- Prefer standalone architecture for new Angular code
  unless an existing constraint requires NgModules.

---

## 19. Key takeaways

Feature Modules help organize traditional Angular
applications around meaningful business functionality.

Their primary purpose is architectural organization,
not application initialization or automatic performance
optimization.

A well-designed feature has focused responsibilities,
clear boundaries and intentional dependencies.

Shared Modules provide reusable functionality that
can support multiple application features.

Modern Angular allows the same feature-oriented
architecture to be implemented with standalone
components instead of NgModules.

The important architectural decision is how business
functionality is organized, not how many module
classes the application contains.
