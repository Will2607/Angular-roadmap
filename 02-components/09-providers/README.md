# Providers

## What is a Provider?

A provider is a configuration that tells Angular how to obtain a dependency when a component or another service requests it.

Imagine an e-commerce application where several components need to calculate order totals.

Instead of implementing the same calculation in every component, we create a service:

```typescript
@Injectable()
export class OrderService {
  calculateTotal(price: number, quantity: number): number {
    return price * quantity;
  }
}
```

Now we want Angular to make this service available to a component:

```typescript
@Component({
  selector: 'app-order-summary',
  providers: [OrderService],
  template: '<h2>Order Summary</h2>'
})
export class OrderSummaryComponent {
  private readonly orderService = inject(OrderService);
}
```

Three important things happen here:

1. `@Injectable()` allows Angular to use the class as an injectable dependency.
2. `providers: [OrderService]` registers the service with the component's injector.
3. `inject(OrderService)` requests the service instance from Angular.

Angular is responsible for creating and supplying the instance when needed.

The component does not need to create the service manually.

## What problem do Providers solve?

Without Dependency Injection, a component could create its own dependencies directly:

```typescript
export class OrderSummaryComponent {
  private readonly orderService = new OrderService();
}
```

This works for an ordinary TypeScript class, but the component is now responsible for creating its dependency.

If the service requires additional dependencies, the component may also need to know how to create those dependencies.

Replacing the service with a different implementation also becomes more difficult.

With Angular providers, the component simply requests what it needs:

```typescript
private readonly orderService = inject(OrderService);
```

Angular determines how to obtain the dependency.

This separates the component's responsibilities from the creation and configuration of its dependencies.

The main benefits are:

- Reduced coupling.
- Easier dependency replacement.
- Improved testability.
- Centralized dependency configuration.
- Greater control over service instances.

## Service, Provider, Injector and Dependency Injection

These concepts are related, but they are not the same.

| Concept | Responsibility |
| --- | --- |
| Service | Contains reusable logic, state or functionality. |
| Provider | Describes how Angular should obtain a dependency. |
| Injector | Resolves dependencies using registered providers. |
| Dependency Injection | The mechanism through which dependencies are supplied to their consumers. |

For example, consider a healthcare application.

An appointment component requests `AppointmentService`.

The injector searches for a provider associated with `AppointmentService`.

The provider tells the injector how to obtain the dependency.

The injector returns the service instance to the component.

```mermaid
flowchart TD
    A[AppointmentComponent] -->|Requests AppointmentService| B[Injector]
    B -->|Finds configuration| C[Provider]
    C -->|Defines how to obtain dependency| B
    B -->|Returns service instance| A
```

The provider is the configuration, not the service instance itself.

## The providers property

The `providers` property is part of the `@Component` decorator.

It allows dependencies to be registered at the component level.

```typescript
@Component({
  selector: 'app-appointment-editor',
  providers: [AppointmentService],
  template: '<h2>Appointment Editor</h2>'
})
export class AppointmentEditorComponent {
  private readonly appointmentService = inject(AppointmentService);
}
```

This configuration tells Angular that the component has a local provider for `AppointmentService`.

When the service is requested, Angular creates an instance if one has not already been created for that provider.

Subsequent requests resolved through the same provider normally receive the same instance.

A provider does not necessarily create its service immediately when the component is created. The dependency is generally instantiated when it is first requested.

Unlike component-level `imports`, the `providers` property can be used in both standalone and non-standalone components.

## Root-level vs component-level Providers

This distinction is particularly important because it determines how service instances are shared.

### Root-level provider

A service can be registered at the application root:

```typescript
@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {}
```

Angular normally creates one shared instance of this service for the application's root injector.

Different components can request it without registering it individually:

```typescript
export class HeaderComponent {
  private readonly authService = inject(AuthenticationService);
}

export class DashboardComponent {
  private readonly authService = inject(AuthenticationService);
}
```

Assuming neither component overrides the provider, both receive the same service instance.

This is useful when the application needs to share functionality or state.

Typical examples include:

- Authentication state.
- User preferences.
- Application-wide configuration.
- Shared application caches.

```mermaid
flowchart TD
    A[Root Injector] --> B[AuthenticationService instance]
    C[HeaderComponent] --> B
    D[DashboardComponent] --> B
    E[ProfileComponent] --> B
```

### Component-level provider

A service can also be registered inside a component:

```typescript
@Injectable()
export class DraftService {}
```

```typescript
@Component({
  selector: 'app-appointment-editor',
  providers: [DraftService],
  template: '<h2>Appointment Editor</h2>'
})
export class AppointmentEditorComponent {
  private readonly draftService = inject(DraftService);
}
```

Imagine that the application displays two appointment editors:

```html
<app-appointment-editor />
<app-appointment-editor />
```

Each component instance receives its own DraftService instance when the dependency is requested.

The two editors do not automatically share their draft state.

```mermaid
flowchart TD
    A[Appointment Editor A] --> B[DraftService instance A]
    C[Appointment Editor B] --> D[DraftService instance B]
```

This is useful when different component instances need isolated state.

Typical examples include:

- Independent form drafts.
- Separate booking or checkout sessions.
- Independent dashboard filters.
- Multiple editors displayed simultaneously.

### Comparison

| Root-level provider | Component-level provider |
| --- | --- |
| Registered using `providedIn: 'root'`. | Registered through `@Component.providers`. |
| Normally shared throughout the application. | Local to a particular component instance and its descendants. |
| Has application-level scope. | Has component-level scope. |
| Suitable for shared functionality or state. | Suitable for isolated functionality or state. |
| Normally lives as long as the root injector. | Normally lives as long as its component's injector. |

The appropriate approach depends on whether the service should be shared or isolated.

## Provider visibility and inheritance

A component-level provider is not necessarily limited to the component that registers it.

Descendant components can also request that dependency.

Consider an enterprise analytics dashboard:

```typescript
@Component({
  selector: 'app-analytics-dashboard',
  imports: [ReportSummaryComponent],
  providers: [ReportService],
  template: '<app-report-summary />'
})
export class AnalyticsDashboardComponent {
  protected readonly reportService = inject(ReportService);
}
```

The child component can request the same service:

```typescript
@Component({
  selector: 'app-report-summary',
  template: '<h2>Report Summary</h2>'
})
export class ReportSummaryComponent {
  protected readonly reportService = inject(ReportService);
}
```

The child does not register ReportService again.

Angular can resolve it through the parent component's injector.

```mermaid
flowchart TD
    A[AnalyticsDashboardComponent] --> B[ReportService instance A]
    C[ReportSummaryComponent] --> B
    A --> C
```

Both components therefore receive the same instance, assuming the child does not override the provider.

An unrelated sibling outside the dashboard's provider scope cannot access that particular local instance through normal dependency resolution.

Angular's injectors form a hierarchy.

In a simplified component example, Angular searches for a dependency in the current component's injector, then in relevant ancestor injectors and finally in the appropriate environment injectors.

If Angular cannot find a matching provider, the dependency cannot be resolved and an injection error occurs.

The complete injector hierarchy will be studied in the Dependency Injection section.

## Overriding a root-level Provider

A service registered at the root level can also be provided locally.

Consider the following service:

```typescript
@Injectable({
  providedIn: 'root'
})
export class ReportService {}
```

Most components use the shared root instance:

```typescript
export class DashboardComponent {
  protected readonly reportService = inject(ReportService);
}
```

However, a particular component may need a separate instance:

```typescript
@Component({
  selector: 'app-isolated-report',
  providers: [ReportService],
  template: '<h2>Isolated Report</h2>'
})
export class IsolatedReportComponent {
  protected readonly reportService = inject(ReportService);
}
```

Angular finds the local ReportService provider before the root provider.

The isolated report therefore receives a separate instance.

The root instance continues to exist and remains available to other components outside the local provider's scope.

This does not replace the root service throughout the application.

It overrides dependency resolution within a particular part of the component hierarchy.

## Provider lifecycle

When a service is provided at component level, its Angular-managed lifetime is associated with that component's injector.

Consider an editing component with a local DraftService.

When the component requests the service, Angular creates the local instance.

While the component remains active, the service can preserve its state.

When the component is destroyed, Angular also destroys the injector and performs the appropriate cleanup for the services it manages.

A new component instance can then receive a new service instance.

This makes component-level providers useful for temporary state that should not automatically be shared across the entire application.

Registering a service locally does not mean that Angular creates a new instance every time a method is called.

## Provider configuration syntax

The simplest way to register a service is:

```typescript
providers: [OrderService]
```

This is shorthand for:

```typescript
providers: [
  {
    provide: OrderService,
    useClass: OrderService
  }
]
```

The `provide` property identifies the dependency that consumers will request.

This identifier is called an injection token.

The `useClass` property tells Angular which class implementation to instantiate.

When a component requests:

```typescript
inject(OrderService);
```

Angular searches for the OrderService token and resolves its associated provider.

Angular supports several ways to configure providers.

| Configuration | Purpose |
| --- | --- |
| useClass | Create an instance of a specified class. |
| useValue | Supply an existing value directly. |
| useFactory | Obtain the dependency by calling a function. |
| useExisting | Resolve another existing provider through an alias. |

## useClass

The `useClass` configuration allows Angular to provide a specific class implementation.

Suppose a cybersecurity application defines a general notification service:

```typescript
export abstract class NotificationService {
  abstract getMessage(): string;
}
```

A particular implementation provides security notifications:

```typescript
@Injectable()
export class SecurityNotificationService extends NotificationService {
  getMessage(): string {
    return 'Security monitoring is active';
  }
}
```

The component can configure the following provider:

```typescript
providers: [
  {
    provide: NotificationService,
    useClass: SecurityNotificationService
  }
]
```

Now the component requests:

```typescript
inject(NotificationService);
```

Angular returns an instance of SecurityNotificationService.

The component requests the general dependency without needing to create the specific implementation.

This is useful when different implementations must follow the same contract.

Examples include:

- Real and mock services.
- Different storage implementations.
- Alternative notification mechanisms.
- Different implementations for specific features.

## useValue

The `useValue` configuration allows Angular to provide an existing value instead of constructing a class.

The provided value can be a string, number, object, function or another JavaScript value.

Consider an AI monitoring dashboard that needs configuration information.

```typescript
interface ModelConfig {
  modelName: string;
  timeout: number;
}
```

A TypeScript interface cannot be used directly as an injection token because interfaces disappear when TypeScript is compiled to JavaScript.

For this reason, Angular provides InjectionToken:

```typescript
const MODEL_CONFIG = new InjectionToken<ModelConfig>(
  'MODEL_CONFIG'
);
```

Now we can register a configuration value:

```typescript
providers: [
  {
    provide: MODEL_CONFIG,
    useValue: {
      modelName: 'Forecast Model',
      timeout: 5000
    }
  }
]
```

The component retrieves the configuration using:

```typescript
protected readonly config = inject(MODEL_CONFIG);
```

Angular returns the supplied configuration object.

It does not instantiate a class or execute a factory.

It also does not automatically clone the provided object for each consumer.

For configuration objects, immutable values are often preferable.

Typical use cases include:

- Feature flags.
- Application settings.
- Default configuration.
- Constants and reusable policies.

## useFactory

The `useFactory` configuration tells Angular to obtain a dependency by calling a function.

Imagine a logistics platform where a delivery policy depends on the selected region.

```typescript
export class DeliveryPolicy {
  constructor(
    public readonly estimatedDays: number
  ) {}
}
```

A factory function can create the appropriate policy:

```typescript
function createDeliveryPolicy(): DeliveryPolicy {
  const region = inject(DELIVERY_REGION);

  if (region === 'domestic') {
    return new DeliveryPolicy(2);
  }

  return new DeliveryPolicy(7);
}
```

The provider configuration is:

```typescript
providers: [
  {
    provide: DELIVERY_REGION,
    useValue: 'domestic'
  },
  {
    provide: DeliveryPolicy,
    useFactory: createDeliveryPolicy
  }
]
```

When a component requests DeliveryPolicy, Angular calls the factory function if the dependency has not already been resolved.

The factory obtains the region through Dependency Injection and creates the corresponding policy.

Angular stores the resulting dependency for subsequent requests resolved by that provider.

A factory is useful when the dependency cannot be configured through a simple class constructor or a fixed value.

Typical use cases include:

- Configuration-dependent services.
- Environment-specific implementations.
- Dependencies that require initialization logic.
- Dependencies created using other injected values.

## useExisting

The `useExisting` configuration creates an alternative token for an already registered dependency.

Suppose a banking application uses a TransactionService, but another part of the application expects a dependency called PAYMENT_TRACKER.

```typescript
const PAYMENT_TRACKER = new InjectionToken<TransactionService>(
  'PAYMENT_TRACKER'
);
```

The provider configuration can be written as:

```typescript
providers: [
  TransactionService,
  {
    provide: PAYMENT_TRACKER,
    useExisting: TransactionService
  }
]
```

Now two different tokens can resolve the same instance:

```typescript
const transactionService = inject(TransactionService);
const paymentTracker = inject(PAYMENT_TRACKER);
```

If both requests resolve through these providers:

```typescript
transactionService === paymentTracker; // true
```

Angular does not create another TransactionService instance for the alias.

This is particularly useful when:

- Supporting older dependency names.
- Exposing the same service through different contracts.
- Preserving shared state between different consumers.

### useClass vs useExisting

These configurations may appear similar, but they behave differently.

```typescript
providers: [
  TransactionService,
  {
    provide: PAYMENT_TRACKER,
    useClass: TransactionService
  }
]
```

Each token has its own class provider.

Requesting both tokens can create two different instances.

With useExisting:

```typescript
providers: [
  TransactionService,
  {
    provide: PAYMENT_TRACKER,
    useExisting: TransactionService
  }
]
```

Both tokens resolve the same instance.

Use useClass to provide a class implementation.

Use useExisting when you want an alias to an existing dependency.

## Imports vs Providers

These two metadata properties have different responsibilities.

```typescript
@Component({
  imports: [TransactionSummaryComponent],
  providers: [TransactionService],
  template: '<app-transaction-summary />'
})
export class TransactionsComponent {
  private readonly transactionService = inject(TransactionService);
}
```

The imports array makes TransactionSummaryComponent available to the component's template.

The providers array makes TransactionService available through Dependency Injection.

| imports | providers |
| --- | --- |
| Configures template dependencies. | Configures injectable dependencies. |
| Accepts supported Angular components, directives, pipes and NgModules. | Accepts services and other provider configurations. |
| Determines what can be used in an Angular template. | Determines how dependencies can be resolved. |

An imported NgModule can also contribute its own providers, but imports and providers have different primary responsibilities.

## Common mistakes

### 1. Assuming Injectable automatically registers a service

```typescript
@Injectable()
export class ReportService {}
```

This configuration allows the class to participate in Angular Dependency Injection, but it does not automatically register a provider.

The service must be registered in an appropriate injector.

For example:

```typescript
providers: [ReportService]
```

Alternatively, use `providedIn: 'root'` when a shared root-level service is appropriate.

### 2. Providing a shared service in every component

If multiple components register the same service locally:

```typescript
providers: [AuthenticationService]
```

Each component can receive its own instance.

This may cause state that was intended to be shared to become isolated.

Use a root-level provider when the application requires a shared service and avoid unnecessary local overrides.

### 3. Assuming local providers are accessible everywhere

A service provided inside a component is not automatically available to unrelated components.

Provider visibility depends on Angular's injector hierarchy.

### 4. Confusing useClass with useExisting

Two separate useClass providers can produce different instances even when they reference the same implementation class.

Use useExisting when multiple tokens must resolve the same instance.

### 5. Registering services in imports

Incorrect:

```typescript
imports: [OrderService]
```

Services are not template dependencies.

Use the appropriate dependency injection configuration instead.

### 6. Calling inject() outside an injection context

The inject() function must be called within a valid Angular injection context.

Component field initialization and provider factories are common valid contexts.

Do not assume inject() can be called from any arbitrary method at any time.

## Recommended practices

- Use root-level providers when functionality or state should be shared.
- Use component-level providers when component instances require independent state.
- Avoid registering services locally without a specific reason.
- Use useValue for existing configuration values.
- Use useFactory when dependency creation requires additional logic.
- Use useExisting when different tokens must resolve the same dependency.
- Keep provider configuration readable.
- Avoid confusing dependency injection with template imports.
- Consider the lifetime and visibility of every stateful service.

## Summary

A provider tells Angular how to obtain a dependency.

The injector uses the provider configuration to resolve the dependency requested by a consumer.

The location where a provider is registered determines its visibility and lifetime.

Root-level providers are generally shared.

Component-level providers allow local instances and isolated state.

The fundamental decision is not simply which service to provide, but where and how that service should be provided.