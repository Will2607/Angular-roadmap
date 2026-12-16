# Organizing styles

A professional Angular application has more than one place for CSS. The places should have different jobs. Mixing them makes a later change hard to predict.

**Application-wide styles.** Typography for the product, and the tokens other rules read, belong in a stylesheet the workspace registers. In an Angular CLI project that registration is the `styles` array on the build options. A file named `global-styles.css` is not global until it appears there.

```json
{
  "projects": {
    "ledger": {
      "architect": {
        "build": {
          "options": {
            "styles": ["src/styles.css"]
          }
        }
      }
    }
  }
}
```

That snippet is an illustration. This repository does not contain an `angular.json`.

The global file is a good home for custom properties:

```css
:root {
  --product-color-text: #1c2430;
  --product-color-border: #d0d7de;
  --product-space-md: 1rem;
}
```

A component then uses `var(--product-color-border)` instead of copying the hex value. Custom properties inherit, so a token on `:root` is visible inside a component under the default scoping. A Sass variable would not, because it is gone after compilation.

**Component styles.** The layout, type adjustments, and borders of one view belong with that component, through `styles`, `styleUrl`, or `styleUrls`. The TypeScript, template, and stylesheet sit in the same directory so the relative path stays short and the owner is obvious.

**Feature conventions.** A banking feature can agree that every status view uses a `transaction-status` class and reads the same tokens. A healthcare feature can do the same for appointment cards. The agreement is a convention, not a second framework. It keeps selectors small. A selector that begins with a long chain of elements is harder to override and easier to break.

**Reusable patterns.** A card border that appears in a SaaS dashboard, an analytics metric, and an incident panel should be a token or a small shared rule, not three copied declarations. Share the value. Do not share a stylesheet by pretending every component file is global.

**Design systems.** A design system is the named set of tokens, patterns, and rules a product family uses. Angular does not require one, and this lesson does not build one. The relationship is simple. The system defines the tokens, often as custom properties in a registered global stylesheet. Each component consumes those tokens and keeps its own layout. A banking interface, a clinic schedule, an order summary, and an AI monitoring page can share the type color and the spacing scale while their components stay separate.

**What to avoid.** A global selector such as `div` or `*` restyles components the author did not open. `!important` freezes a conflict instead of resolving it. A class named `red` describes a color, not the severity or the status, and color alone is not an accessible status. Component styles should not be copied from one feature to another when a token would do.

**Where this shows up.** An enterprise SaaS dashboard keeps page chrome global and each widget's layout local. A banking transaction view reads shared status tokens and owns its own grid. A healthcare appointment card owns its heading size. An e-commerce order line reuses the spacing scale. An AI monitoring page uses the same text color for model names and evaluation scores, and keeps the score layout in the component that renders the score.

The stylesheet language can stay CSS. SCSS is useful when a configured build needs variables or nesting before the CSS exists. It is not a requirement. The browser still receives CSS.

Verified on 16 December 2026 against the workspace `styles` option at [angular.dev/reference/configs/workspace-config](https://angular.dev/reference/configs/workspace-config) and custom properties at [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables).
