# View Encapsulation

## What is View Encapsulation?

View Encapsulation is the mechanism Angular uses to control the scope of a component's CSS styles.

Its main purpose is to prevent styles defined inside one component from unintentionally affecting other components.

Imagine an e-commerce application with two components:

- ProductCardComponent.
- OrderSummaryComponent.

Both components use a CSS class called `title`.

The product card defines:

```css
.title {
  color: blue;
}
```

The order summary defines:

```css
.title {
  color: green;
}
```

Without style encapsulation, both CSS rules could affect the same elements because they use the same class name.

The final appearance would depend on the CSS cascade, specificity and stylesheet order.

Angular's View Encapsulation helps prevent this conflict by controlling where component styles can be applied.

Each component can maintain its own visual appearance without requiring globally unique names for every CSS class.

## The encapsulation property

Angular allows developers to configure style encapsulation through the `encapsulation` property of the @Component decorator.

```typescript
import {
  Component,
  ViewEncapsulation
} from '@angular/core';

@Component({
  selector: 'app-product-card',
  template: '<h2 class="title">Product Details</h2>',
  styles: `
    .title {
      color: blue;
    }
  `,
  encapsulation: ViewEncapsulation.Emulated
})
export class ProductCardComponent {}
```

The ViewEncapsulation enum contains the available encapsulation modes.

The three traditional production modes are:

- ViewEncapsulation.Emulated.
- ViewEncapsulation.None.
- ViewEncapsulation.ShadowDom.

Angular also exposes ExperimentalIsolatedShadowDom as an experimental mode in newer versions.

Each mode controls component style boundaries differently.

## ViewEncapsulation.Emulated

Emulated encapsulation is Angular's default encapsulation mode under the standard compiler configuration.

Angular simulates style isolation without creating a native Shadow DOM.

Consider the following banking component:

```typescript
@Component({
  selector: 'bank-account-summary',
  template: `
    <h2 class="title">Account Summary</h2>
    <p>Account status: Active</p>
  `,
  styles: `
    .title {
      color: blue;
    }
  `,
  encapsulation: ViewEncapsulation.Emulated
})
export class AccountSummaryComponent {}
```

Now consider another component:

```typescript
@Component({
  selector: 'bank-payment-summary',
  template: `
    <h2 class="title">Payment Summary</h2>
    <p>Payment status: Approved</p>
  `,
  styles: `
    .title {
      color: green;
    }
  `,
  encapsulation: ViewEncapsulation.Emulated
})
export class PaymentSummaryComponent {}
```

Both components use a CSS class called title.

However, Angular scopes their CSS rules separately.

The account summary title appears blue.

The payment summary title appears green.

Neither component's title rule unintentionally changes the other component's title.

## How Emulated encapsulation works

Angular achieves this behaviour by generating special HTML attributes and modifying component CSS selectors.

Suppose the original template contains:

```html
<h2 class="title">Account Summary</h2>
```

The rendered DOM may resemble:

```html
<bank-account-summary _nghost-c123>
  <h2 class="title" _ngcontent-c123>
    Account Summary
  </h2>
</bank-account-summary>
```

Angular also transforms the original CSS rule:

```css
.title {
  color: blue;
}
```

Into a scoped rule conceptually similar to:

```css
.title[_ngcontent-c123] {
  color: blue;
}
```

The CSS rule now matches elements with both:

- The title class.
- The generated component-specific attribute.

Another component may use a different generated attribute:

```html
<bank-payment-summary _nghost-c456>
  <h2 class="title" _ngcontent-c456>
    Payment Summary
  </h2>
</bank-payment-summary>
```

Its compiled CSS may resemble:

```css
.title[_ngcontent-c456] {
  color: green;
}
```

Because the selectors contain different generated attributes, the CSS rules are scoped to their respective component templates.

The generated attribute names shown here are illustrative.

Their exact names and identifiers are Angular implementation details and can change between versions and builds.

Multiple instances of the same component can share its style-scoping identifier.

Developers should never depend on these generated attributes in application code.

### _nghost and _ngcontent

These generated attributes have different responsibilities.

| Attribute | Purpose |
| --- | --- |
| _nghost-* | Identifies the component's host element for style scoping. |
| _ngcontent-* | Identifies elements belonging to a component's template. |

The host element is the HTML element that represents the Angular component itself.

For example:

```html
<bank-account-summary>
  <h2>Account Summary</h2>
</bank-account-summary>
```

The bank-account-summary element is the host.

The h2 element belongs to the component's view.

## Can global styles affect Emulated components?

Yes.

Emulated encapsulation prevents ordinary component-scoped selectors from unintentionally matching elements outside their own template.

However, it does not prevent global CSS rules from matching elements inside the component.

Suppose the application contains the following global stylesheet:

```css
.title {
  font-size: 24px;
  font-weight: bold;
}
```

This rule can still affect elements with the title class inside different Emulated components.

The browser evaluates all applicable CSS declarations according to normal CSS rules.

This includes:

- The CSS cascade.
- Selector specificity.
- Style inheritance.
- Source order.
- CSS importance.

Component styles do not automatically override every global style.

This is why Emulated encapsulation should not be understood as complete CSS isolation.

It mainly provides local style scoping.

## Styling child components

Suppose a dashboard component contains another Angular component.

```html
<section>
  <app-transaction-card />
</section>
```

The dashboard can style the child component's host element:

```css
app-transaction-card {
  display: block;
  margin-bottom: 16px;
}
```

However, an ordinary scoped CSS selector in the dashboard does not automatically match the internal elements of TransactionCardComponent.

The child component controls the styles of its own template.

Inherited CSS properties, such as font or color, can still pass through normal CSS inheritance.

This distinction allows parent components to control layout while child components manage their internal appearance.

## ViewEncapsulation.None

ViewEncapsulation.None disables Angular's component style scoping.

The styles associated with that component behave like global styles.

Consider a cybersecurity application:

```typescript
@Component({
  selector: 'sec-global-status',
  template: `
    <p class="security-status">
      System operational
    </p>
  `,
  styles: `
    .security-status {
      color: green;
      font-weight: bold;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class GlobalStatusComponent {}
```

Angular does not add component-scoping attributes to the CSS selector.

The rule remains equivalent to:

```css
.security-status {
  color: green;
  font-weight: bold;
}
```

Once Angular includes this stylesheet, other matching elements elsewhere in the application can also be affected.

For example:

```html
<p class="security-status">
  Another system status
</p>
```

This element does not need to belong to GlobalStatusComponent.

The CSS selector is no longer restricted to that component's template.

## When to use ViewEncapsulation.None

This mode can be useful when a component intentionally introduces styles that should be shared globally.

Possible use cases include:

- Application-wide typography rules.
- Explicitly shared utility classes.
- Integration with certain legacy styling systems.
- Global styling infrastructure.

However, a dedicated global stylesheet is often a clearer place for application-wide styles.

Using None unnecessarily can cause:

- Unexpected visual changes in other components.
- CSS naming collisions.
- Increased dependency between unrelated features.
- Difficult-to-debug styling problems.

For this reason, disabling encapsulation should be an intentional architectural decision.

## Understanding Light DOM and Shadow DOM

Before studying ViewEncapsulation.ShadowDom, it is important to understand two browser concepts.

### Light DOM

Light DOM refers to ordinary DOM content outside a shadow tree, including the children supplied to a shadow host.

For example:

```html
<div class="container">
  <h2>Dashboard</h2>
  <p>System status: Active</p>
</div>
```

These elements belong to the normal document structure.

Ordinary CSS selectors can match them.

Angular components using Emulated or None generally render their templates into this regular DOM structure.

### Shadow DOM

Shadow DOM is a native browser feature that allows an element to contain a separate DOM tree.

That tree is attached to the element through a ShadowRoot.

For example:

```text
app-device-monitor
└── #shadow-root
    ├── style
    └── section
        ├── h2
        └── p
```

The app-device-monitor element is the shadow host.

The ShadowRoot contains the component's internal structure and styles.

The browser provides style-scoping boundaries between the shadow tree and the rest of the document.

Shadow DOM is a web standard. It is not an Angular-specific technology.

## ViewEncapsulation.ShadowDom

Angular can use the browser's native Shadow DOM instead of simulating style encapsulation.

Consider an Industrial IoT monitoring component:

```typescript
@Component({
  selector: 'iot-device-monitor',
  template: `
    <section>
      <h2 class="title">Device Monitor</h2>
      <p>Device status: Online</p>
    </section>
  `,
  styles: `
    .title {
      color: purple;
    }
  `,
  encapsulation: ViewEncapsulation.ShadowDom
})
export class DeviceMonitorComponent {}
```

Angular creates a ShadowRoot attached to the component's host element.

Its template and styles are rendered inside that shadow tree.

The resulting DOM may conceptually resemble:

```text
iot-device-monitor
└── #shadow-root (open)
    ├── style
    └── section
        ├── h2.title
        └── p
```

The browser scopes the CSS rules defined inside this shadow tree.

The title rule does not ordinarily match unrelated title elements outside the shadow tree.

Unlike Emulated encapsulation, this mechanism relies on the browser rather than Angular-generated CSS scoping attributes.

## Can external styles affect Shadow DOM?

Ordinary document-level CSS selectors cannot directly select arbitrary internal elements of a shadow tree.

For example, this document-level rule:

```css
.title {
  color: red;
}
```

Does not automatically cross a native shadow boundary to match every internal title element.

However, Shadow DOM should not be interpreted as complete isolation from every external styling influence.

There are several important considerations:

- Inherited CSS properties can pass through the shadow host.
- CSS custom properties can be inherited by shadow content.
- The shadow host itself remains styleable from outside.
- Angular's standard ShadowDom renderer can include shared Angular styles inside the shadow root.

Therefore, the browser's native selector boundary and Angular's handling of shared styles are related but different concerns.

Always understand the actual styling dependencies of a ShadowDom component.

## When to use ViewEncapsulation.ShadowDom

Native Shadow DOM is useful when a component requires a stronger separation between its internal styles and its surrounding document.

Possible use cases include:

- Reusable component libraries.
- Embedded widgets.
- Design System components.
- Independent interfaces integrated into different applications.
- Components that need native shadow-tree behaviour.

However, Shadow DOM introduces additional architectural considerations.

It can affect:

- CSS integration.
- Event propagation and event retargeting.
- Content projection.
- Third-party styling libraries.
- DOM inspection and testing.
- Accessibility-related integration.

It should not be selected solely because it appears to provide stronger style isolation.

## ExperimentalIsolatedShadowDom

Newer Angular versions expose an additional encapsulation mode:

```typescript
ViewEncapsulation.ExperimentalIsolatedShadowDom
```

This mode uses native Shadow DOM while preventing Angular's external shared styles from being automatically included in the component's shadow root.

It offers stronger isolation from Angular-managed global styles than the standard ShadowDom mode.

However, it is explicitly experimental.

Its API and behaviour may change in future Angular versions.

It also should not be treated as a security boundary or as a guarantee that browser-level CSS inheritance no longer exists.

For production applications, evaluate its stability and compatibility before adopting it.

The three traditional modes remain the primary focus of this lesson.

## Comparing encapsulation modes

| Characteristic | Emulated | None | ShadowDom |
| --- | --- | --- | --- |
| Default Angular mode | Yes | No | No |
| Native ShadowRoot | No | No | Yes |
| Generated CSS scoping attributes | Yes | No | Not required |
| Component selectors scoped locally | Yes | No | Yes |
| Component styles can affect unrelated ordinary DOM elements | Normally no | Yes | Normally no |
| Global CSS can match internal elements directly | Yes | Yes | Restricted by the native shadow boundary |
| CSS inheritance | Supported | Supported | Supported |
| CSS custom properties | Supported | Supported | Supported |
| Typical use | Standard Angular components | Intentionally global styling | Native style isolation |

Standard ShadowDom also has Angular-specific shared stylesheet behaviour, as explained previously.

## The :host selector

The :host selector allows a component to style its own host element.

Consider the following component:

```typescript
@Component({
  selector: 'app-subscription-card',
  template: `
    <h2>Subscription Details</h2>
    <p>Professional Plan</p>
  `,
  styles: `
    :host {
      display: block;
      padding: 16px;
      border: 1px solid #ccc;
      border-radius: 8px;
    }
  `
})
export class SubscriptionCardComponent {}
```

The styles apply to the app-subscription-card host element itself.

They do not target only the h2 or p elements inside its template.

The :host selector is useful for controlling:

- Component display behaviour.
- Component borders.
- Background colours.
- Padding.
- Host dimensions.
- Layout participation.

Angular supports :host in Emulated encapsulation by transforming it into scoped attribute selectors.

In ShadowDom mode, the browser implements :host natively.

### Conditional host styling

The :host selector can also accept a selector condition:

```css
:host(.compact) {
  padding: 8px;
}
```

This rule applies when the host element has the compact class:

```html
<app-subscription-card class="compact" />
```

The component can therefore expose a simple styling variation through its host.

## The :host-context selector

The :host-context selector allows a component to apply styles based on a matching context outside its host.

For example, consider a dashboard that supports a dark theme:

```css
:host-context(.dark-theme) {
  background-color: #111827;
  color: white;
}
```

The component is rendered within the following structure:

```html
<section class="dark-theme">
  <app-analytics-card />
</section>
```

The component can detect the dark-theme context and apply the corresponding styles.

Angular supports :host-context in Emulated encapsulation through compiler transformation.

However, the native browser version of :host-context is deprecated.

For modern theming systems, CSS custom properties often provide a more portable and maintainable alternative.

## Styling components with CSS custom properties

CSS custom properties allow external consumers to customize a component without breaking its encapsulation.

Consider an insurance policy card:

```typescript
@Component({
  selector: 'insurance-policy-card',
  template: `
    <h2>Policy Information</h2>
    <p>Status: Active</p>
  `,
  styles: `
    :host {
      display: block;
      padding: 16px;
      background: var(--policy-background, white);
      color: var(--policy-text-color, black);
    }
  `
})
export class PolicyCardComponent {}
```

The component provides default values for its custom properties.

A parent component can customize the card:

```css
insurance-policy-card {
  --policy-background: #1e293b;
  --policy-text-color: white;
}
```

The parent does not need to select the component's private internal elements.

Instead, it configures the visual properties that the component intentionally exposes.

This approach is particularly useful in:

- Design Systems.
- Multi-tenant applications.
- White-label products.
- Enterprise theming systems.
- Reusable component libraries.

CSS custom properties support normal inheritance, including inheritance through a shadow host.

## Understanding ::ng-deep

The ::ng-deep selector is a historical Angular mechanism that allows a selector to bypass Emulated style encapsulation beyond that point.

For example:

```css
:host ::ng-deep .internal-title {
  color: red;
}
```

This allows a selector to match elements inside descendant component views that would normally be outside its scoped template.

Angular strongly discourages new usage of ::ng-deep.

It remains supported primarily for backwards compatibility.

Using it can create architectural problems because a parent component becomes dependent on the internal CSS structure of another component.

If the child component changes its internal class names, the parent's styling can stop working.

Prefer alternatives such as:

- CSS custom properties.
- Documented component styling APIs.
- Explicit host classes.
- Shared design tokens.
- Intentionally scoped global styles.
- CSS parts when a native Shadow DOM component explicitly exposes them.

Do not use ::ng-deep as a general solution for styling child components.

It does not provide a way to bypass native browser Shadow DOM boundaries.

## Common mistakes

### 1. Assuming Emulated blocks all global styles

Global CSS selectors can still match elements inside Emulated components.

Normal CSS inheritance and cascade rules continue to apply.

### 2. Disabling encapsulation to fix every styling problem

ViewEncapsulation.None may solve a particular selector problem, but it also makes the component's styles global.

First identify why the original CSS rule is not matching.

### 3. Using Angular-generated attributes manually

Attributes such as _nghost and _ngcontent are framework implementation details.

Do not use them as stable selectors in application CSS or tests.

### 4. Assuming Shadow DOM blocks all inherited styles

CSS properties and custom properties can still be inherited through the shadow host.

Shadow DOM is not complete isolation from every external styling influence.

### 5. Excessive use of ::ng-deep

Bypassing encapsulation can create unwanted dependencies between components.

Expose intentional styling configuration instead.

### 6. Confusing View Encapsulation with security

View Encapsulation controls styling boundaries.

It does not protect sensitive information, enforce authorization or prevent arbitrary JavaScript access.

## Recommended practices

- Keep Emulated as the default for ordinary Angular components.
- Use None only when global styling is intentional.
- Use ShadowDom when native browser encapsulation provides a specific architectural benefit.
- Use :host to style the component's host element.
- Prefer CSS custom properties for customizable components and theming.
- Avoid new ::ng-deep usage.
- Keep global styling rules predictable.
- Do not rely on generated Angular scoping attributes.
- Consider CSS inheritance and specificity when debugging styles.
- Treat experimental encapsulation modes with appropriate caution.

## Summary

View Encapsulation determines how Angular scopes component styles.

Emulated uses generated attributes and transformed CSS selectors to simulate encapsulation.

None disables style scoping, allowing component styles to behave globally.

ShadowDom uses native browser shadow trees to provide a browser-enforced selector boundary.

The :host selector styles the component's host element.

CSS custom properties allow components to expose intentional customization points without breaking style encapsulation.

The main objective is to maintain predictable styling while preserving clear boundaries between components.