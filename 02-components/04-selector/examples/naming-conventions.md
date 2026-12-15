# Selector names

A selector is part of the public surface of a component. Parent templates write it, reviewers search for it, and the compiler treats it as an identifier. The names below follow the [selector guide](https://angular.dev/guide/components/selectors) and the [HTML custom element name rules](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name). They are recommendations plus, for custom element names, HTML constraints. They are not a rule that every Angular application must use the prefix `app-`.

## One prefix for the product

The Angular team recommends a short, consistent prefix for the custom components defined in a project. The prefix says where the component comes from. It is chosen for the application or for a component library, and then every component in that scope uses it. Assigning a fresh prefix to each component removes the information the prefix was for.

The CLI's default prefix is `app-`. That is the starter default, not a requirement of the framework. A bank, a clinic, and a component library published for several products can each choose a different prefix. These are the prefixes used by the examples in this lesson and by the naming illustrations below:

| Prefix | Scope it identifies |
| --- | --- |
| `fin-` | A financial application |
| `med-` | A healthcare platform |
| `sec-` | A cybersecurity platform |
| `ai-` | An AI product |
| `saas-` | An enterprise SaaS application |
| `analytics-` | An analytics platform |
| `commerce-` | An e-commerce application |
| `iot-` | An industrial monitoring application |

A logistics product, an insurer, or an energy console would pick one prefix of its own and keep it. The letters are a project decision. The practice is the part to copy: one prefix, used throughout that codebase.

Angular uses `ng` for framework selectors. The guide says never to use `ng` as the prefix of your own components. `ng-transaction-summary` looks like a framework element and collides with that reserved mark.

## Lowercase and dash-case

Write selectors in lowercase and separate words with hyphens: `fin-transaction-summary`, `med-appointment-action`, `analytics-kpi-card`. The selector guide asks for lowercase dash-case on attribute selectors as well as on elements. Component selectors are case-sensitive, so `Fin-Transaction-Summary` is a different selector from `fin-transaction-summary`.

A custom element name has a stricter rule than a convention. In the HTML specification, a valid custom element name starts with a lowercase letter, contains no uppercase letters, and contains a hyphen. The hyphen keeps the name out of the set of element names the HTML standards may add later. `fin-transaction-summary` meets that rule. `transaction` does not, because it has no hyphen. Angular's own guidance repeats the hyphen requirement and uses custom element names for the vast majority of components.

An attribute selector is not a custom element name. `[med-appointment-action]` is an attribute on a native element. The hyphen there is the dash-case convention, so the attribute is readable and consistent with the element's prefix. It is not the HTML custom-element hyphen rule. The host in that example is `button`, which is already defined by HTML.

## Uniqueness

Within the set of components that can appear in the same template, each host must match one component. Identical selector strings collide. Different strings also collide when both match one element, such as `[sec-review-access]` and `button[sec-review-access]` on the same button. Uniqueness is a property of the match, not only of the spelling.

Prefixes reduce accidental overlap between an application and a library, and between two applications that might later be combined. They do not replace a review of the actual match. A library that already uses `fin-` is a reason to choose a different prefix, or to import that library knowingly and avoid its names.

## What is required, and what is a recommendation

| Rule | Kind |
| --- | --- |
| A custom element name contains a hyphen, starts with a lowercase letter, and has no uppercase letters | HTML requirement for that name to be a valid custom element name |
| Component selectors are case-sensitive | Angular matching rule |
| Most components use a custom element selector | Angular recommendation |
| One short prefix for the application or library | Angular recommendation. `app-` is only the CLI default |
| Attribute selectors use lowercase dash-case | Angular recommendation |
| Do not use the `ng` prefix | Angular rule for application and library code |
| Every component in a product uses a different industry prefix | Not a requirement. The opposite is the recommendation |
