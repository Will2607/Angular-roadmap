# How Angular processes component styles

A component style starts as source text and ends as CSS the browser can apply. Angular associates that CSS with the component. It does not walk every declaration at runtime and decide which element wins. The browser does that, using the ordinary cascade.

The source may be a string in `styles`, a `.css` file named by `styleUrl` or `styleUrls`, or a preprocessor file such as `.scss`. Those are different places to write the same kind of thing: CSS, or a language that a build turns into CSS.

```mermaid
flowchart TD
  meta["Component metadata"]
  source["Inline CSS or external stylesheet"]
  prep["Preprocessing when applicable"]
  build["Angular compilation and build processing"]
  associated["Component-associated styles"]
  render["Styles made available during rendering"]
  browser["Browser CSS evaluation"]
  view["Styled component view"]

  meta --> source
  source --> prep
  prep --> build
  build --> associated
  associated --> render
  render --> browser
  browser --> view
```

**Component metadata.** `styles`, `styleUrl`, and `styleUrls` tell the compiler which source belongs to the class. They do not paint the page by themselves.

**Inline CSS or external stylesheet.** A string in `styles` is already the stylesheet text. A path is a file next to the component, resolved relative to that component file. The browser does not fetch that path as a separate request in a typical compiled application. The build reads it.

**Preprocessing when applicable.** A `.css` file skips this step. A `.scss` file needs a Sass compiler, and the application must be configured to use it. The preprocessor output is CSS. Sass variables disappear in that output. CSS custom properties remain, because they are CSS. This educational repository has no preprocessor and no build configuration, so the appointment card's SCSS stays source.

**Angular compilation and build processing.** The compiler attaches the CSS to the component's JavaScript output. Component styles therefore follow the JavaScript module that defines the component. That is why an external component stylesheet does not imply an extra HTTP request at runtime. The same inclusion applies when the component is loaded later: the styles arrive with the compiled component, and they become available when that component is rendered. This description is the public behavior. It is not a map of compiler internals.

**Component-associated styles.** The CSS is now the component's styles, not a loose file and not a `style` attribute in the HTML. Under the default scoping, those rules are meant for that component's template. Global styles remain a separate set, registered by the application build.

**Styles made available during rendering.** When Angular creates the component's view, the associated styles are included. Writing the CSS inline in metadata is not a faster runtime path than writing it in a file. Both are source locations. After compilation, both are styles of the component.

**Browser CSS evaluation.** The browser parses the CSS and applies the cascade: origin, importance, specificity, and source order. Inheritance applies to inherited properties and to custom properties. Angular does not re-evaluate each declaration in place of the browser.

**Styled component view.** The pixels are the browser's result. They depend on the component CSS, any global CSS that also matches, and the cascade. A component rule does not win only because it was declared on the component.

Verified on 16 December 2026 against Angular 22.3.3 and the styling guide at [angular.dev/guide/components/styling](https://angular.dev/guide/components/styling).
