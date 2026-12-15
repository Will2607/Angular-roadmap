# Component Selectors

A component selector is the fourth topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Component metadata](../03-metadata/README.md) introduced `selector` as one field of the object passed to `@Component`. This lesson is about that field: what the string means, how Angular matches it to an element, which forms are legal, and which mistakes produce [NG0300](https://angular.dev/errors/NG0300) or [NG8001](https://angular.dev/errors/NG8001).

Templates, styles, imports, and directives appear only where a selector cannot be explained without them. The files under `examples/` are independent reading references. They are not an application. Nothing in this lesson was compiled or executed.

**Verified on 15 December 2026.** Angular 22 is the active major. The latest stable release is 22.3.3, published on 9 December 2026. Selector behavior was checked against the [component selector guide](https://angular.dev/guide/components/selectors), the [host element guide](https://angular.dev/guide/components/host-elements), and the error pages named above. The selector guide was built from 22.3.3.

## What a selector is

A component selector is the string Angular uses to decide that a particular element in a template is a particular component. In a payments workspace the string `fin-transaction-summary` means: this element is the transaction summary. The component class is still `TransactionSummary`. The selector is the name templates use.

The string is written in the metadata and read in other templates. Those are the two ends of the same rule. The metadata declares it. A parent template uses it by writing an element that satisfies it. Nothing else in the class, including the class name, is consulted when Angular makes that match.

```ts
@Component({
  selector: 'fin-transaction-summary',
  template: `...`,
})
export class TransactionSummary {}
```

```html
<fin-transaction-summary></fin-transaction-summary>
```

The first block is the declaration. The second is a use. The selector guide describes every component this way: the selector determines how the component is used, and a matching element in another template is that use.

## Why Angular needs selectors

A template is a tree of elements. Angular has to know which of those elements own a component instance and a component view. The class file cannot point at a specific element in every parent that might use it. Parents are written later, in other files, sometimes in other features. The selector is the stable contract between them.

Without a selector, the compiler would have to guess. It might treat every unfamiliar tag as a component, or it might require the parent to name a class in a way that is not HTML. The selector keeps the contract in the template language. A reviewer reading a banking overview sees `<fin-transaction-summary>` and knows which region that is, using the same skill they use to read any other element.

The contract also protects the page from typos. Angular's usual choice is a custom element name. By default, a custom tag that matches no available component is reported as an error. A mistyped `fin-transaction-summry` fails the build instead of rendering an empty unknown tag. That safety is a reason the guide recommends custom element names for the vast majority of components. Attribute and class selectors do not get the same check, which is why they are the exception rather than the default.

## Selectors and metadata

`selector` is optional on the metadata type. A component that other templates place by an element needs one, because the selector is the only match rule those templates have. The string lives with the template source and the style fields because all of them configure the component. It does not live on the instance. Two transaction summaries on one screen are two instances, and they share one selector.

The metadata lesson distinguished the class, the decorator, the metadata object, and the instance. The selector is a property of the metadata object. Changing it changes which elements match. It does not change the TypeScript type of the class, and it does not move the business facts, such as a transfer reference, into the decorator.

## Selectors and HTML elements

The thing a selector matches is an element in a template. The element that matches is the component's host. The [host element guide](https://angular.dev/guide/components/host-elements) states the relationship in one direction: Angular creates an instance for every HTML element that matches the selector, that element is the host, and the component template is rendered inside it.

For the transaction summary, the host is `<fin-transaction-summary>`. The article and the heading in the component template appear inside that host in the rendered tree. The parent's template does not contain the article. It contains the host. The component's template does not contain the host. It contains what goes inside the host.

```mermaid
flowchart LR
  declared["selector: fin-transaction-summary"]
  written["Element in the parent template"]
  host["Host element"]
  view["Component template rendered inside the host"]
  declared --> host
  written --> host
  host --> view
```

The declaration and the written element meet at the host. The view is a later step. Matching the selector does not by itself paint the summary. It chooses the host for which Angular will create an instance and then render the template.

A native element can be the host. The appointment action uses `<button med-appointment-action type="button">`. The host is still a button. The component template is still rendered inside it. The button's own attributes stay on the host. That is the reason to choose an attribute selector, and it is developed with the HealthTech example below.

## How Angular matches selectors

Angular matches selectors statically, while it compiles the template. The compiler looks at the elements written in the source and at the selectors of the components available to that template. When one component matches an element, the compiled template records that association.

This is not the browser walking the live document with the CSS engine, and it is not a check that runs again on every user action. The selector guide is explicit: changing the DOM at runtime, either through Angular bindings or through DOM APIs, does not affect the components that were rendered. Adding `analytics-kpi-card` to a `div` from script, after compilation, does not create a KPI card component. The class was not in the template the compiler matched.

```mermaid
flowchart LR
  meta[Component metadata]
  compile[Template compilation]
  available[Available selectors]
  match[Selector matching]
  instance[Instantiation]
  render[Template rendering]
  meta --> compile --> available --> match --> instance --> render
```

Compile time owns metadata, the template source, the set of available selectors, and the match. Runtime owns instantiation and rendering for hosts the compiler already chose. [selector-matching.md](./examples/selector-matching.md) walks each of those stages and lists a matching and a non-matching element for every supported form.

The available set matters as much as the string. A component that exists in the repository and is not available to this template does not match here. For a standalone parent, availability means the child class is listed for that parent's template. That is a scope fact. This lesson does not expand it into the `imports` field. A custom element with no available component is an unknown element, which is [NG8001](https://angular.dev/errors/NG8001).

An element can match exactly one component. If two components match the same element, Angular reports an error. That collision is [NG0300](https://angular.dev/errors/NG0300) at runtime. Matching is the decision. Instantiation creates one object for the matched host. Rendering fills that host with the component template. A successful match that is then overwritten by a second match is not a second instance. It is an error, because one element has one component.

## Case sensitivity

Component selectors are case-sensitive. `fin-transaction-summary` does not match `Fin-Transaction-Summary`. The same rule applies to attributes, classes, and attribute values. `button[type="reset"]` does not match `type="Reset"`.

HTML's rules for custom element names agree with the practical outcome. A valid custom element name contains no uppercase letters. Angular's dash-case convention asks for lowercase in attribute selectors too. Writing the selector and the template in lowercase is what keeps the case-sensitive match aligned with a legal custom element name. An uppercase selector is not a combinator and not a typo the compiler will fold. It is a different string.

## Element selectors

An element selector matches the tag name. `fin-transaction-summary` matches `<fin-transaction-summary>` and does not match a transfer detail that uses another tag. The [FinTech example](./examples/element-selector.component.ts) is this form. The prefix `fin-` marks the financial application. The rest of the name is the region. Together they are a custom element name.

This is the recommended default. The guide says the vast majority of components should use a custom element name, and that the name should include a hyphen, as the HTML specification requires of a valid custom element name. The hyphen matters for HTML, not as an Angular decoration. A valid custom element name starts with a lowercase letter, contains no uppercase letters, and contains a hyphen, so that future HTML element names are not taken by application code. `fin-transaction-summary` satisfies that. A name with no hyphen, such as `summary`, does not.

Use an element selector when the component is a region of the product: a transaction summary, a model-status panel, a shipment milestone. Avoid it when the host must remain a specific native element and the native behavior of that element is the point. A button is the usual case. Replacing `<button>` with `<fin-submit>` drops the button's built-in role and keyboard behavior unless the new element reimplements them. That cost is why the next form exists.

The limitation is the one that makes the form safe. The tag is yours, so a typo is visible, and the tag cannot also be a plain `div` that merely looks styled. The component owns the element.

## Attribute selectors

An attribute selector matches elements that carry an attribute. `[med-appointment-action]` matches `<button med-appointment-action type="button">`. The attribute may also require an exact value, written with `=`, as in `[type="reset"]`. No other attribute-value operator is supported.

The [HealthTech example](./examples/attribute-selector.component.ts) puts the component on a native button. The host remains a button, so the platform's button behavior remains: it is in the tab order, it activates from the keyboard, and authors can set `type` and `aria-label` on the element itself. The guide calls out ARIA attributes as a reason this form is valuable. The component template renders inside the button. In the example the visible label is static text in that template. There is no click handler. The button's label is component content, not an event.

Use an attribute selector when the host should be a standard element and consumers should use that element's API directly. The guide's own pattern is a custom button. Avoid it for ordinary regions. Angular does not report an error when it meets a custom attribute that matches no available component. A forgotten import then leaves a normal button, and the appointment view never appears. An element selector would have failed the build. That silence is the limitation. The selector guide states it directly, and it is the reason attribute selectors need a careful review rather than a habit.

Attribute names in this role should be lowercase dash-case, with the same application prefix as the rest of the product: `med-`, not `Med` and not a one-off token.

## Class selectors

A class selector matches the presence of a CSS class in the template source. `.analytics-kpi-card` matches `<div class="analytics-kpi-card">`. The [analytics example](./examples/class-selector.component.ts) is a KPI card. The class token is the match rule.

A stylesheet can use that same token to set a border. Matching a component and applying CSS are different operations. The compiler match happens once, against the template as written. The browser applies CSS to whatever elements have the class when it styles the document, including classes that appear later. Those clocks do not meet. A runtime class change can change appearance. It cannot instantiate `KpiCard`.

The ambiguity is the reason to avoid the form for most components. A reader cannot tell from the class whether it exists to select a component, to style a card, or both. Two jobs then share a name, and edits to one are unsafe for the other. The host is usually a `div` or a `span`, so a missing component also fails quietly: the tag is known HTML, and NG8001 is about the element name. Prefer `analytics-kpi-card` as an element selector unless a native host is required. The class form is legal. It is rarely the clearest legal choice.

## Combined selectors

Concatenating selector parts means every part must be true of the same element. `button[sec-review-access]` matches a button that carries that attribute. It does not match an anchor that carries the attribute, and it does not match a button without the attribute. The [cybersecurity example](./examples/combined-selector.component.ts) is an access-review action. Both conditions are on the host. Neither condition searches inside a parent.

```mermaid
flowchart TB
  host["One host element"]
  tag["Element is button"]
  attr["Attribute sec-review-access is present"]
  host --> tag
  host --> attr
```

Both branches have to hold. Concatenation is not a CSS combinator. A combinator, such as a space or `>`, describes a relationship between two elements. Angular component selectors do not support combinators. The descendant form `div button` and the child form `div > button` are not a way to say "a button inside a panel." The selector describes one host.

The same file shows exact attribute values: `button[type="reset"]` matches `<button type="reset">` and does not match `<button type="button">`. The equals sign is the only attribute-value operator Angular supports. The compiler compares the attribute value written in the template with the value written in the selector. It does not run the browser's attribute-selector engine, so prefix, suffix, substring, and word operators have no meaning here. They remain CSS. Use concatenation when a native element must be narrowed so that not every button becomes the component. Avoid stacking so many conditions that the usage is harder to write than a custom element would have been. If every use is `<button sec-review-access type="button">` and the native button behavior matters, the combined selector is doing its job.

## Multiple selectors

A comma separates alternatives. `saas-subscription-status, [saas-subscription-status]` matches the custom element or an element that carries the attribute. The [SaaS example](./examples/multiple-selectors.component.ts) uses both shapes. Either alternative is sufficient. This is the opposite of concatenation, which requires every part.

```mermaid
flowchart TB
  rule["saas-subscription-status, [saas-subscription-status]"]
  element["Custom element"]
  attribute["Attribute on another element"]
  rule --> element
  rule --> attribute
```

The guide says Angular creates a component for each element that matches any selector in the list. "Any" is the comma. "Each element" is the instance boundary. An element that happens to satisfy both alternatives, `<saas-subscription-status saas-subscription-status>`, is still one element. It gets one instance of this component. The second alternative does not create a second instance. A second component matching that element would be a collision, not a second copy of the same class.

Use a comma when one component genuinely has two public shapes, often so existing templates can keep an attribute while new templates use an element. Avoid it as a way to accept every markup habit a team has tried. Each alternative is a public API. Two shapes mean two things to document, search, and keep unique against other components. A single element selector is easier to own unless the second shape has a real caller.

## The `:not()` pseudo-class

`:not()` narrows a selector by excluding hosts. `[commerce-promotion]:not(button)` matches an element that has the attribute and is not a button. The [e-commerce example](./examples/not-selector.component.ts) uses it so promotional copy can sit on an `aside` or a `section`, while a button that carries the same attribute stays a button. The positive condition and the negative condition both apply. Drop the attribute and the element does not match. Use a button and the element does not match either.

`:not()` is the only pseudo-class Angular supports in a component selector. `:hover`, `:first-child`, and the rest are not match rules for components. Pseudo-elements such as `::before` are not supported either. A pseudo-element is generated content, not a host that can receive a component instance.

The selector parser also rejects two shapes that look like CSS. A `:not()` nested inside another `:not()` is rejected. A comma-separated list inside a single `:not()` is rejected. Those are limits of Angular's selector support, not a suggestion to approximate them with combinators. Use `:not()` when a real host must be excluded and the positive condition is already a selector you would otherwise accept. Avoid it when a custom element would express the region without a negation. Negations are harder to read in a template review than a tag name.

## Angular selectors and CSS selectors

Both use a notation that looks like CSS. They do different jobs, at different times, with different grammars. The [CSS selectors specification](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors), as implemented by browsers, is the styling language. Angular documents a limited subset of the basic forms for component matching. A selector that is legal in a stylesheet can be meaningless, or actively misleading, in `@Component`.

| | Angular component selector | Browser CSS selector |
| --- | --- | --- |
| Primary purpose | Choose which component owns an element | Choose which elements receive style declarations |
| Matching behavior | One component for each matched element in a compiled template | Every matching element can receive the declarations |
| When matching happens | Statically, while Angular compiles the template | In the browser, as the document and its styles are applied |
| Supported syntax | Type, attribute, class, concatenation, commas, and `:not()` | The CSS selector grammar |
| Combinators | Not supported | Descendant, child, and sibling combinators are supported |
| Pseudo-classes | `:not()` only | `:hover`, `:focus`, and many others |
| Pseudo-elements | Not supported | `::before`, `::after`, and others |
| Attribute-value operators | Exact `=` only | `=`, `~=`, `|=`, `^=`, `$=`, `*=` |
| Case sensitivity | Component selectors are case-sensitive | Depends on the document language and the attribute |
| Dynamic DOM changes | Do not create or remove component matches | Can change which elements match a style rule |
| Result | A component instance and that component's template | Visual styling |

Nothing in the Angular column becomes true because the same text would be true in a stylesheet. `div button` styles buttons inside a div. As a component selector, that combinator is unsupported. `[type*="reset"]` is a substring test in CSS and is not an Angular component selector.

## Supported and unsupported syntax

Supported:

- A type selector: `fin-transaction-summary`
- An attribute selector: `[med-appointment-action]`
- An exact attribute value: `[type="reset"]`
- A class selector: `.analytics-kpi-card`
- Concatenated conditions on one element: `button[sec-review-access]`
- A comma-separated list of alternatives: `saas-subscription-status, [saas-subscription-status]`
- `:not()` appended to narrow a selector: `[commerce-promotion]:not(button)`

Unsupported:

- Combinators, including the descendant space, the child `>`, and sibling `+` and `~`
- Pseudo-classes other than `:not()`, such as `:hover`
- Pseudo-elements, such as `::before`
- Attribute operators other than `=`
- Namespace selectors, such as `svg|a`
- A `:not()` nested inside another `:not()`, and a comma-separated list inside one `:not()`

[common-mistakes.ts](./examples/common-mistakes.ts) keeps each unsupported form in a comment, next to a corrected selector. The comments also separate unsupported syntax from conventions, from collisions, and from a valid selector that simply does not match the element someone wrote.

## Naming conventions

Names are part of making the match predictable. Use lowercase dash-case. Give the application or the library one prefix, and use it on the components of that project. Do not give every component its own industry prefix, and do not treat `app-` as mandatory. The CLI uses `app-` when a project does not choose. A bank can use `fin-`. A clinic can use `med-`. A library that is shared by several products uses the library's prefix, not the prefix of whichever application imported it this week.

Never use `ng` as your prefix. That prefix belongs to Angular's framework selectors.

[naming-conventions.md](./examples/naming-conventions.md) lists `fin-`, `med-`, `sec-`, `ai-`, `saas-`, `analytics-`, `commerce-`, and `iot-`, and it separates HTML's custom-element requirements from Angular's recommendations. Uniqueness sits in that note as well. A unique spelling is not enough when two different spellings match one element.

## When to use each form

| Form | Use it when | Avoid it when |
| --- | --- | --- |
| Element | The component is a region and can own its tag. This is the usual case. | The host must remain a native control. |
| Attribute | The host is a native element and its built-in API, including accessibility attributes, should stay on that element. | The component is an ordinary region, or a silent missing import would be expensive. |
| Class | You have a specific reason to match a class token and you accept the clash with styling. | A reader could confuse the class with a stylesheet hook. Prefer an element. |
| Combined | A native element must be narrowed by an attribute or an exact attribute value. | The concatenation is trying to express a parent-child relationship. |
| Comma-separated | One component has two real public shapes. | The list is a history of unused markup. |
| `:not()` | A positive match must exclude a specific host, such as a button. | A dedicated element name would be clearer, or the exclusion needs unsupported CSS. |

## Selector collisions and NG0300

One element, one component. [NG0300](https://angular.dev/errors/NG0300) is the runtime error when that rule is broken. The error page describes two situations. Two selectors are present on one node and each matches a different component. Or one selector on a node matches more than one component.

```mermaid
flowchart TB
  button["button with two matching selectors"]
  review["Review component"]
  audit["Audit component"]
  review --> button
  audit --> button
  button --> ng0300["NG0300"]
```

Different strings can still overlap. The error page's example is a button that carries both `stroked-button` and `raised-button`, each the selector of a different component. Neither string is a duplicate of the other. Both match the same button, and that is enough. `[sec-review-access]` and `button[sec-review-access]` overlap in the same way on `<button sec-review-access>`. Identical strings, such as two components both named `fin-transaction-summary`, are the obvious case of the same problem.

The collision is in the match set, so searching for one exact selector string may not find the other component. The error message names the element. From that element, find every selector that matches it, including selectors from imported libraries. The documented fix is to make the selectors unique in what they match, so Angular has one component to render. Renaming one side, or narrowing it until the overlap disappears, is the repair. Two intentional matches on one host are not a supported composition technique in this lesson.

## Unknown elements and NG8001

[NG8001](https://angular.dev/errors/NG8001) is reported while compiling, when an element cannot be resolved. The tag is not defined by HTML, and no available component or directive has that element selector. The page identifies [NG0304](https://angular.dev/errors/NG0304) as the related runtime error: the tag is not a known element. NG8001 is the compile-time form. NG0304 is what that failure looks like if it is reached at runtime.

Three ordinary causes sit inside that definition. The selector in the template is misspelled, so it matches nothing. The component is real, but it is not available to this template, so the compiler cannot use its selector. The component's selector and the tag differ by case, which is a failed match because matching is case-sensitive.

A missing import and a selector mismatch look alike for a custom element: the tag has no component. The repair is different. A mismatch is fixed by making the strings agree. A missing component is fixed by making that component available to the template. Neither repair is to hide the diagnostic. This lesson does not use schemas or compiler options to silence an unknown tag. An unknown `fin-transaction-summry` should stay visible until the name or the availability is corrected.

Attribute selectors do not take this path. The guide states that Angular does not report an error for a custom attribute that matches no component. `<button med-appointment-action>` with the component unavailable is still a known `button`. The failure is a missing view, not NG8001. Class selectors on a known tag fail the same quiet way. That difference is a design consequence of checking element names, and it belongs in the choice of selector.

## Mistakes and practices

The commented cases in [common-mistakes.ts](./examples/common-mistakes.ts) follow the rules above. Unsupported combinators, pseudo-classes, pseudo-elements, attribute operators, and namespaces are syntax the selector subset does not implement. Uppercase and a missing prefix are match or convention problems, not combinators. Overlapping selectors are valid forms aimed at one element. A valid `button[sec-review-access]` still does not match an anchor. A class added from script is not a match.

The practices are the same rules stated as decisions. Prefer a lowercase custom element with the product prefix and a hyphen. Use an attribute or a combined selector when the host must be a native element, and review those call sites because a missing component stays quiet. Keep one public selector unless a second shape has a caller. Exclude a host with `:not()` only when the positive selector is already the right one. Make match sets disjoint, including library selectors. Treat NG8001 as a wrong name or an unavailable component, and correct that cause.

## Enterprise use

The selector is a boundary between teams. The form and the prefix are how that boundary stays readable.

**FinTech.** The payments workspace uses `fin-` on every component of that application. `fin-transaction-summary` is the settled-transfer region. A neighboring account overview writes the element and does not reimplement the summary. A second product inside the same bank does not invent `pay-` for one card and `fin-` for the next.

**HealthTech.** Scheduling keeps `<button med-appointment-action type="button">` so the control remains a button for keyboard and assistive technology. The attribute carries the `med-` prefix. The team does not replace the button with a custom tag that would have to rebuild the button contract.

**Cybersecurity.** Access review uses `button[sec-review-access]` so ordinary buttons elsewhere on the identity console are not review actions. A second component whose selector is only `[sec-review-access]` would collide on that button and raise NG0300. The narrower selector is the one that states the host they meant.

**Enterprise SaaS.** Subscription status is offered as an element and, for older admin screens, as an attribute. Both alternatives are the same component. New screens use `<saas-subscription-status>`. The attribute remains only while those older screens exist.

**Data and analytics.** A KPI is a region, so the durable name is an element, `analytics-kpi-card`. The class-selector example exists to show the match, and to show why a dashboard stylesheet should not have to share that token with the component.

**E-commerce.** A promotion can be a section of a product page and must not capture the add-to-cart button. `[commerce-promotion]:not(button)` excludes that host. The storefront's other components still use the `commerce-` prefix.

**AI products, industrial monitoring, logistics, insurance, energy, compliance, and cloud operations.** Each of those products picks one prefix and uses element selectors for its regions: a model-status panel in an AI product (`ai-`), a sensor reading on a line (`iot-`), a shipment milestone in a logistics console, a policy summary for an insurer, a generation mix for an energy desk, a control result in a compliance tool, a deployment status in an operations console. The industries differ. The selector decision does not. One prefix for that codebase, a hyphenated lowercase element for a region, an attribute only when the host must stay a native control, and no second component whose selector also matches that host.

## Key takeaways

- A selector is the metadata string that decides which elements are hosts for a component. Templates use it by writing a matching element.
- Angular matches selectors statically while compiling the template. Runtime changes to classes or attributes do not instantiate a component. Matching, instantiation, and rendering are three steps.
- The supported subset is type, attribute, class, concatenation, commas, and `:not()`. Combinators, other pseudo-classes, pseudo-elements, non-equals attribute operators, and namespaces are not part of that subset.
- An element can match one component. Overlapping selectors raise NG0300 even when the strings differ. A custom tag with no available component is NG8001 at compile time and NG0304 at runtime.
- Custom element selectors are the default. They need a hyphen and lowercase to be valid custom element names. Attribute selectors preserve a native host and do not get the unknown-element check.
- One prefix belongs to the application or library. `app-` is the CLI default, not a universal requirement. `ng` is reserved by the framework.
- Case-sensitive matching means the template and the selector must use the same case. Lowercase dash-case keeps that match aligned with HTML.

## Examples

The references are independent. None of them imports another. The `.component.` file names follow this repository's convention.

**[element-selector.component.ts](./examples/element-selector.component.ts)** is a FinTech transaction summary. The selector is `fin-transaction-summary`. The usage is `<fin-transaction-summary></fin-transaction-summary>`. The template renders inside that host.

**[attribute-selector.component.ts](./examples/attribute-selector.component.ts)** is a HealthTech appointment action on a native button: `[med-appointment-action]`. The label is static. The notes explain the missing unknown-element check.

**[class-selector.component.ts](./examples/class-selector.component.ts)** is an analytics KPI card matched by `.analytics-kpi-card`. The notes separate that match from CSS.

**[combined-selector.component.ts](./examples/combined-selector.component.ts)** is a cybersecurity review button, `button[sec-review-access]`, plus `button[type="reset"]` for an exact attribute value.

**[multiple-selectors.component.ts](./examples/multiple-selectors.component.ts)** is a SaaS subscription status with an element alternative and an attribute alternative.

**[not-selector.component.ts](./examples/not-selector.component.ts)** is an e-commerce promotion, `[commerce-promotion]:not(button)`, with matching and non-matching hosts listed in the comments.

**[selector-matching.md](./examples/selector-matching.md)** is the compile-time path from metadata to rendering, and a table of every supported form.

**[naming-conventions.md](./examples/naming-conventions.md)** is lowercase dash-case, one prefix per product, the HTML hyphen rule, and the reserved `ng` prefix.

**[common-mistakes.ts](./examples/common-mistakes.ts)** comments unsupported syntax, weak names, collisions, a selector that does not match the written element, a missing component, and a runtime class change. The exported component is a corrected `iot-sensor-reading` element.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path. This lesson covers component selectors only.
- [Component selectors](https://angular.dev/guide/components/selectors) — static compile-time matching, the supported subset, `:not()`, prefixes, and the attribute-selector warning. Built from Angular 22.3.3. Consulted 15 December 2026.
- [Anatomy of a component](https://angular.dev/guide/components) — the selector as the way a component is used in a template.
- [Component host elements](https://angular.dev/guide/components/host-elements) — the matched element is the host, and the template renders inside it.
- [`@Component`](https://angular.dev/api/core/Component) — `selector` as metadata. One component is instantiated for a given element.
- [Angular style guide](https://angular.dev/style-guide) — points selector naming at the components guide and prefers consistency inside a project.
- [NG0300: Selector Collision](https://angular.dev/errors/NG0300) — the runtime error when more than one component matches one element, including different selector strings.
- [NG8001: Invalid Element](https://angular.dev/errors/NG8001) — the compile-time unknown element, and its note that NG0304 is the related runtime error.
- [Angular 22.3.3](https://github.com/angular/angular/releases/tag/v22.3.3) — the latest stable release consulted, published on 9 December 2026. The selector parser rejects nested `:not` and a comma list inside one `:not()`.
- [CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors) — the browser grammar this lesson contrasts with Angular's subset.
- [HTML, valid custom element name](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name) — lowercase, a hyphen, and the excluded built-in names.
