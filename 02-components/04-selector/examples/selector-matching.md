# How Angular matches a selector

Matching is a decision about a template, made while that template is compiled. It is not a search the browser repeats on the live document. This note follows one component from the `selector` field to the rendered view, then compares every supported selector form.

The parent template can match a component only when that component is available to the template's compilation. In a standalone parent, availability means the parent lists the child class in its own `imports` array. That list is how the compiler knows the selector exists. It is not a second copy of the selector. A misspelled tag and a component that was never made available both fail the same way for a custom element: the tag is not a known HTML element and no available component selector claims it.

```ts
import { Component } from '@angular/core';
import { TransactionSummary } from './transaction-summary';

@Component({
  selector: 'fin-account-overview',
  imports: [TransactionSummary],
  template: '<fin-transaction-summary></fin-transaction-summary>',
})
export class AccountOverview {}
```

The import path above is illustrative. The example files in this folder do not import one another.

```mermaid
flowchart LR
  meta[Component metadata]
  compile[Template compilation]
  available[Available component selectors]
  match[Selector matching]
  instance[Component instantiation at runtime]
  render[Component template rendering]
  meta --> compile --> available --> match --> instance --> render
```

## Component metadata

The selector is one field of the object passed to `@Component`. `selector: 'fin-transaction-summary'` stores the match rule with the rest of the component's configuration. The class does not become the selector. The instance does not carry the selector as a business field. Metadata is the definition. The earlier metadata lesson covers that object. This stage only needs the fact that the rule is written there, as a string, before any view exists.

## Template compilation

The parent template is also source code. `<fin-transaction-summary>` is text in that source. During the build, the Angular compiler reads the template and resolves each element against the selectors it is allowed to use. [The selector guide](https://angular.dev/guide/components/selectors) states the consequence directly: Angular matches selectors statically at compile time. Changing the DOM at runtime, whether through a binding or through a DOM API, does not change which components were compiled into that template.

Compile time therefore owns the match. If the element in the source matches exactly one available component, the compiler records that this host will be that component. If it matches none, and the tag is not a known HTML element, the compiler reports [NG8001](https://angular.dev/errors/NG8001). If it matches more than one component, the collision is an error. [NG0300](https://angular.dev/errors/NG0300) is the runtime error documented for that collision.

## Available component selectors

The compiler does not consider every component in the repository. It considers the components available to this template. A transaction summary that exists in the project and is absent from this parent's available set does not match here. The tag then looks like an unknown element. Availability is a scope rule, not a change to the selector string.

Attribute and class selectors are easy to miss for the opposite reason. The host tag may be `button` or `div`, which HTML already defines. The compiler does not raise an unknown-element error for a custom attribute that matches nothing. The guide states that for attributes. The component is simply not part of the compiled template.

## Selector matching

Matching compares the element written in the template with the supported selector forms. The comparison is case-sensitive. A type selector compares the tag name. An attribute selector tests that the attribute is present, and, when a value is written with `=`, that the value is exactly that string. A class selector tests that the class token is present in the source. Concatenated parts must all be true of the same element. A comma separates alternatives. `:not()` removes hosts that meet the negated condition.

The match result is a yes or no for each available component. It is not a stylesheet rule, and it does not create the instance yet. The compiler is choosing which component definition belongs to that element.

## Instantiation at runtime

At runtime Angular creates an instance of the chosen class for that host. One matching element produces one instance. Two alternatives of the same component, both true of one element, still produce one instance, because there is one element and one component. A second element produces a second instance. Runtime uses the decision the compiler already made. It does not re-run selector matching because a class was added or an attribute was set on a live node.

## Rendering

After the instance exists, Angular renders that component's template inside the host. The host is the element that matched. The template is the component's view. Matching, instantiation, and rendering stay in that order. A selector does not paint the summary, and a template does not decide which element it belongs to.

## Compile time and runtime

| | Compile time | Runtime |
| --- | --- | --- |
| What is read | The selector string and the template source. | The component definition the compiler produced. |
| What is decided | Which single component, if any, owns each element. | When to construct the instance for a host that was already matched. |
| What is produced | A template compiled against that decision. | One instance per matched host, then that instance's view. |
| What does not happen | The browser's CSS engine choosing components. | A new match because script changed classes or attributes. |

## Selector forms

| Selector declaration | Matching element | Non-matching element | Explanation |
| --- | --- | --- | --- |
| `fin-transaction-summary` | `<fin-transaction-summary>` | `<fin-transaction-detail>` | The type selector compares the tag name. The names differ, so the detail tag is a different element. |
| `[med-appointment-action]` | `<button med-appointment-action type="button">` | `<button type="button">` | The attribute must be present. The tag can be a native element. |
| `.analytics-kpi-card` | `<div class="analytics-kpi-card">` | `<div class="analytics-kpi">` | The class token in the template source must be the selector's class. A shorter class is not a match. |
| `button[sec-review-access]` | `<button sec-review-access type="button">` | `<a sec-review-access>` | Concatenation requires every part on the same element. An anchor with the attribute fails the element test. |
| `button[type="reset"]` | `<button type="reset">` | `<button type="button">` | The attribute value must equal `reset`. A different value fails. The match is case-sensitive. |
| `saas-subscription-status, [saas-subscription-status]` | `<saas-subscription-status>` or `<p saas-subscription-status>` | `<p>` | The comma offers alternatives. Either shape is enough. A paragraph with neither shape matches nothing. |
| `[commerce-promotion]:not(button)` | `<aside commerce-promotion>` | `<button commerce-promotion type="button">` | The attribute is required, and a button host is excluded. |

A comma is not a combinator. `div fin-transaction-summary`, `div > fin-transaction-summary`, and `button + button` are combinators, and they are outside this table because they are outside the supported subset.
