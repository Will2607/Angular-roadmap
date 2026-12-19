# ViewProviders

## What is viewProviders?

The `viewProviders` property allows an Angular component to provide dependencies that are available to the component itself and the components inside its own view, but not to its projected content.

It works similarly to `providers`, with one important difference: dependency visibility.

To understand this difference, we first need to distinguish between a component's view and its projected content.

## Understanding View Children and Content Children

Imagine an enterprise SaaS application with a reusable billing panel.

The billing panel contains its own header and summary:

```typescript
@Component({
  selector: 'app-billing-panel',
  imports: [BillingSummaryComponent],
  template: `
    <section>
      <h2>Billing Panel</h2>
      <app-billing-summary />
    </section>
  `
})
export class BillingPanelComponent {}
```

The BillingSummaryComponent is defined inside the billing panel's own template.

Therefore, it belongs to the billing panel's view.

### View Children

View children are components, directives or elements defined inside a component's own template.

In the previous example, BillingSummaryComponent is a view child of BillingPanelComponent.

The billing panel is responsible for deciding that the billing summary appears inside its view.

### Content Children

Now imagine that we want the billing panel to accept additional content from the component that uses it.

We modify the billing panel's template:

```typescript
@Component({
  selector: 'app-billing-panel',
  imports: [BillingSummaryComponent],
  template: `
    <section>
      <h2>Billing Panel</h2>

      <app-billing-summary />

      <ng-content></ng-content>
    </section>
  `
})
export class BillingPanelComponent {}
```

Another component can now use the billing panel like this:

```html
<app-billing-panel>
  <app-payment-history />
</app-billing-panel>
```

The PaymentHistoryComponent is supplied by the consumer of BillingPanelComponent.

Angular displays it at the location of ng-content.

This mechanism is called Content Projection.

Although PaymentHistoryComponent is visually displayed inside the billing panel, it was not defined inside the billing panel's own template.

Therefore, it belongs to the billing panel's projected content.

## The difference between view and content

Consider the following structure:

```text
BillingPanelComponent
├── BillingSummaryComponent    (View child)
└── PaymentHistoryComponent    (Content child)
```

The important difference is where each component was declared.

BillingSummaryComponent was declared inside the billing panel's own template.

PaymentHistoryComponent was declared inside the template of the component that consumes the billing panel.

Angular preserves this distinction even after rendering both components inside the same visual container.

This distinction is important because dependency visibility does not depend exclusively on the final DOM structure.

## Understanding ng-content

The ng-content element acts as a placeholder for content supplied by another component.

For example:

```typescript
@Component({
  selector: 'app-card',
  template: `
    <section class="card">
      <ng-content></ng-content>
    </section>
  `
})
export class CardComponent {}
```

The consumer supplies the following content:

```html
<app-card>
  <h2>Account Information</h2>
  <p>Account status: Active</p>
</app-card>
```

Angular displays the heading and paragraph inside the card.

The card controls the surrounding structure, while the consumer controls the content.

Content projection is useful for creating reusable components such as:

- Cards.
- Dialogs.
- Panels.
- Form containers.
- Dashboard widgets.
- Layout components.

The ng-content element is an Angular projection placeholder, not an ordinary DOM element.

Content Projection will be studied in greater detail in a later lesson.

## How providers works with projected content

Consider a billing service that manages a session identifier:

```typescript
@Injectable()
export class BillingSessionService {
  readonly sessionName: string = 'Billing Session';
}
```

We register the service using providers:

```typescript
@Component({
  selector: 'app-billing-panel',
  imports: [BillingSummaryComponent],
  providers: [BillingSessionService],
  template: `
    <h2>Billing Panel</h2>

    <app-billing-summary />

    <ng-content></ng-content>
  `
})
export class BillingPanelComponent {
  protected readonly session = inject(
    BillingSessionService
  );
}
```

Suppose both BillingSummaryComponent and a projected PaymentHistoryComponent request BillingSessionService.

Both can resolve the locally provided service, assuming they do not override it and no special injection resolution options are used.

The provider is visible to:

- BillingPanelComponent itself.
- BillingSummaryComponent, which belongs to its view.
- PaymentHistoryComponent, which belongs to its projected content.

All three can receive the same locally provided service instance.

```mermaid
flowchart TD
    A[BillingPanelComponent] --> B[BillingSessionService]
    C[View child] --> B
    D[Projected content child] --> B
```

This is appropriate when a reusable container intentionally shares a dependency with the content supplied by its consumers.

## How viewProviders works

Now replace providers with viewProviders:

```typescript
@Component({
  selector: 'app-billing-panel',
  imports: [BillingSummaryComponent],
  viewProviders: [BillingSessionService],
  template: `
    <h2>Billing Panel</h2>

    <app-billing-summary />

    <ng-content></ng-content>
  `
})
export class BillingPanelComponent {
  protected readonly session = inject(
    BillingSessionService
  );
}
```

The component still has access to BillingSessionService.

BillingSummaryComponent also has access to it because it belongs to the billing panel's own view.

However, PaymentHistoryComponent cannot resolve that particular local provider because it was projected into the billing panel from another template.

```mermaid
flowchart TD
    A[BillingPanelComponent] --> B[BillingSessionService]
    C[View child] --> B
    D[Projected content child] -. Cannot access this local provider .-> B
```

The service is still locally registered, but its visibility is restricted.

This is the fundamental purpose of viewProviders.

## providers vs viewProviders

The following table assumes normal dependency resolution without additional overrides.

| Consumer | providers | viewProviders |
| --- | --- | --- |
| Component that registers the provider | Available | Available |
| Children declared inside its own template | Available | Available |
| Projected content children | Available | Not available through this provider |
| Unrelated components outside its scope | Not available | Not available |

Both properties support the same types of provider configuration, including:

- Class providers.
- useClass.
- useValue.
- useFactory.
- useExisting.

The main difference is which consumers can access the registered dependency.

## Does projected content always receive an injection error?

No.

This is an important distinction.

If viewProviders prevents projected content from accessing a particular local provider, Angular may still find another provider for the same dependency elsewhere in the injector hierarchy.

Consider an analytics application with an organization-wide reporting configuration.

The outer dashboard provides the following value:

```typescript
providers: [
  {
    provide: REPORT_MODE,
    useValue: 'Organization'
  }
]
```

An internal analytics panel overrides that dependency using viewProviders:

```typescript
viewProviders: [
  {
    provide: REPORT_MODE,
    useValue: 'Internal'
  }
]
```

Components inside the analytics panel's own view resolve:

```text
Internal
```

Components projected into the analytics panel cannot access that local view provider.

Instead, they can resolve the organization-level value:

```text
Organization
```

The projected component does not necessarily lose access to the dependency completely.

It only loses access to the provider that is restricted to the receiving component's view.

If no other matching provider exists, Angular normally reports an injection error.

## Optional dependency injection

Sometimes a component needs to determine whether a dependency is available without causing an injection error.

Angular supports optional injection:

```typescript
protected readonly session = inject(
  BillingSessionService,
  { optional: true }
);
```

If Angular finds the dependency, it returns the corresponding instance.

If no matching provider can be resolved, it returns null.

This is useful for demonstrating provider visibility.

For example:

```html
<p>
  Session: {{ session?.sessionName ?? 'Not available' }}
</p>
```

The component can display whether the service is accessible.

Optional injection does not bypass viewProviders restrictions.

It simply allows the dependency to be absent.

## Why would we use viewProviders?

Imagine a reusable healthcare appointment editor.

The editor contains:

- An internal appointment form.
- An internal validation summary.
- A local service that manages temporary appointment state.
- A content projection area where other features can provide additional controls.

The internal form and validation summary need access to the appointment state service.

However, externally supplied content does not necessarily need access to that internal state.

Using viewProviders allows the editor to expose its dependency to its own view without making the same local provider available to projected components.

This creates a clearer boundary between:

- The component's internal implementation.
- Content supplied by external consumers.

It is especially useful when developing reusable component libraries and enterprise Design Systems.

## Combining providers and viewProviders

A component can use both properties at the same time.

Consider a reporting panel that shares its general configuration with projected content but keeps its editing session internal.

```typescript
@Component({
  selector: 'app-report-editor',
  providers: [ReportConfigurationService],
  viewProviders: [ReportDraftService],
  template: `
    <h2>Report Editor</h2>

    <ng-content></ng-content>
  `
})
export class ReportEditorComponent {}
```

In this example:

- ReportConfigurationService is available to the component, its view children and its projected content.
- ReportDraftService is available to the component and its view children, but not through that provider to projected content.

This allows the component to define different visibility boundaries for different dependencies.

## Provider instances and lifecycle

The viewProviders property registers dependencies at component level, just like providers.

For ordinary class providers, each instance of the component can have its own locally provided service instance when the service is requested.

Consider:

```html
<app-report-editor />
<app-report-editor />
```

If ReportEditorComponent registers ReportDraftService using viewProviders, the two report editors can receive separate local instances.

Their internal draft states are independent.

Angular also associates the lifetime of these locally created services with their component injector.

When the component is destroyed, Angular performs the corresponding cleanup for the services it manages.

The distinction between providers and viewProviders concerns visibility, not a fundamentally different service creation mechanism.

## When to use providers

Use providers when the dependency should be accessible to both internal view components and projected content.

Examples:

- Shared configuration for a reusable form container.
- A workflow context shared with externally supplied controls.
- A coordination service shared by all participating components inside a container.

## When to use viewProviders

Use viewProviders when the dependency is intended for the component's internal view.

Examples:

- Temporary editing state.
- Internal dashboard coordination.
- Internal form management.
- Local state used by reusable Design System components.
- Dependencies that projected content should not automatically consume.

If a component does not use content projection, the practical difference between providers and viewProviders may not be observable in its normal component structure.

The distinction becomes particularly important when the component accepts externally supplied content.

## Common mistakes

### 1. Assuming all visually nested components belong to the view

A component displayed inside another component is not necessarily a view child.

It may have been projected from another template.

Angular distinguishes the component's logical structure from its final visual position.

### 2. Expecting projected content to access viewProviders

Projected content cannot resolve the receiving component's local view provider.

Use providers instead if that dependency is intentionally shared with the projected content.

### 3. Assuming projected content always receives null

Optional injection returns null only when Angular cannot resolve any matching provider.

A projected component may obtain the dependency from an ancestor or application-level injector instead.

### 4. Using viewProviders for application-wide services

Component-level view providers are intended for local dependencies.

Use an appropriate application-level provider when functionality or state must be shared throughout the application.

### 5. Treating viewProviders as a security mechanism

ViewProviders controls dependency visibility within Angular.

It does not provide authentication, authorization or protection of sensitive data.

It is an architectural mechanism, not a security boundary.

## Recommended practices

- Use providers for dependencies intentionally shared with projected content.
- Use viewProviders for dependencies intended for a component's internal view.
- Consider the logical component hierarchy instead of relying on the rendered DOM structure.
- Avoid unnecessary local providers for application-wide services.
- Use optional injection only when a dependency can legitimately be absent.
- Keep reusable component internals separate from consumer-provided content.

## Summary

The providers and viewProviders properties both register dependencies at component level.

Their main difference is dependency visibility.

Providers makes dependencies available to the component, its view children and its projected content.

ViewProviders makes dependencies available to the component and its own view, while preventing projected content from resolving those particular local providers.

A projected component may still resolve the same dependency elsewhere in the injector hierarchy.

The key decision is whether a dependency should belong to the component's internal implementation or be shared with its projected content.