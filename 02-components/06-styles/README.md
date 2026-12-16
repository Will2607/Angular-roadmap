# Component Styles

A component style is the sixth topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Metadata](../03-metadata/README.md) introduced `styles`, `styleUrl`, and `styleUrls` as optional configuration. [Templates](../05-template/README.md) established that the template is the source of the view, not the view itself. This lesson is about the CSS associated with that view: where the source is written, how Angular attaches it to the component, and how the browser turns it into a painted result.

Class binding, style binding, `NgClass`, `NgStyle`, and the encapsulation modes are later topics. They are named only where a sentence would be false without the boundary. The files under `examples/` are independent reading references. They are not an application. Nothing in this lesson was compiled or executed.

**Verified on 16 December 2026.** Angular 22 is the active major. The latest stable release is 22.3.3, published on 9 December 2026. The style properties were checked against the [styling guide](https://angular.dev/guide/components/styling), the [components guide](https://angular.dev/guide/components), and the [`@Component` API](https://angular.dev/api/core/Component). Those pages were built from 22.3.3. The compiler's rejection of `styleUrl` together with `styleUrls` was checked in the Angular repository's component resource handling. CSS behavior was checked against [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS).

## What component styles are

A component style is CSS that Angular associates with one component. The source is a string in the metadata, or a stylesheet file the metadata names. After compilation, that CSS belongs to the component in the same sense that the compiled template belongs to the component. When the component is rendered, its styles are included. When a lazy-loaded component is rendered, its styles come with it, because they were emitted with that component's JavaScript.

The styling guide states the result directly: components can optionally include CSS styles that apply to that component's DOM. "Optionally" matters. A component can have a template and no styles of its own. It then relies on the browser's defaults and on whatever global CSS the application registered. A component that does have styles is describing the appearance of its own view.

This is not the HTML `style` attribute. An attribute such as `style="color: #1c2430"` is a presentation hint on one element in the markup. The metadata property `styles` is a stylesheet. The words are close, and the mechanisms are not. The attribute never goes through `styleUrl`. The stylesheet is not written as an attribute on a tag.

## Why components need styles

The template answers what the view contains. It does not answer how far apart the lines are, which type size a heading uses, or where a border sits. Those are CSS questions. Leaving them unanswered means every screen inherits a single undifferentiated look, or someone starts encoding appearance in the markup with attributes that are hard to review.

A security incident panel and a payment summary can both be an article and a heading. They should not have to share one anonymous appearance, and they should not have to copy a pile of attributes onto every element. Component styles exist so each view can carry the CSS that belongs to it, next to the class and the template that already describe it.

## What component styles are responsible for

They own the appearance of that component's view: spacing, type, borders, layout of its own elements, and the use of shared tokens. They do not own the document's base type if the product wants one typeface everywhere. That belongs in a global stylesheet the application registers. They do not own the selector. That names the host. They do not own the facts. The incident reference is template text. The border around the panel is a style.

A useful review question follows. If the change is the border, the gap, or the heading size of this view, edit the component's CSS. If the change is the product's text color everywhere, edit the shared token. If the change is the wording, edit the template.

## Class, metadata, template, styles, host, and DOM

The template lesson separated six pieces. Styles add a seventh, and they change what the browser shows inside the rendered view.

| Piece | Question it answers |
| --- | --- |
| TypeScript class | What can one instance know and do? |
| Metadata | Which template and which styles belong to the component? |
| Template | What structure should the view have? |
| Component styles | Which CSS is associated with that view? |
| Host element | Which DOM element receives the view? |
| Rendered DOM | Which nodes exist, and which CSS the browser applies to them? |

```mermaid
flowchart TB
  classNode["Component class"]
  metadata["Component metadata"]
  template["Template source"]
  styles["Style source"]
  host["Host element"]
  view["Rendered view"]
  browser["Browser applies CSS"]
  metadata --> classNode
  metadata --> template
  metadata --> styles
  template --> view
  styles --> browser
  host --> view
  view --> browser
```

The class is the TypeScript declaration. The decorator holds the metadata. `template` or `templateUrl` names the structure. `styles`, `styleUrl`, or `styleUrls` names the CSS. A parent element that matches the component selector becomes the host, and the compiled template is rendered inside it. The style source is compiled into CSS associated with that component. The browser then evaluates that CSS, together with any global CSS that also matches, and paints the view.

Angular's job ends at association and inclusion. The browser's job is the cascade. A declaration in a component file is not a paint command Angular executes itself.

The component selector and a CSS selector are different tools that both use the word selector. `sec-incident-panel` is the component selector from the [selector lesson](../04-selector/README.md). It decides which element is the host. `.incident-panel` is a class selector in the stylesheet. It decides which elements the rule can match. Sharing a name by accident does not make them the same thing.

## The `styles` property

`styles` holds one or more inline stylesheets. The [`@Component` API](https://angular.dev/api/core/Component) types it as `string | string[]`. A string is one stylesheet. An array is several stylesheets for the same component. The styling guide's own example is one template literal:

```typescript
styles: `
  img {
    border-radius: 50%;
  }
`,
```

A single-quoted string is the same kind of value when the CSS fits on one line: `styles: '.plan { color: #1c2430; }'`. A template literal is still a string. It is the practical way to write the newlines and indentation a real rule needs. The backticks are JavaScript syntax. They are not a second Angular format.

Inline styles are appropriate when the component is small and the CSS is easier to read beside the template than in another file. The subscription card in [inline-styles.component.ts](./examples/inline-styles.component.ts) is that case: one article, a border, a heading size, and paragraph spacing. The limitation is maintainability. A long string in the class file hides the template and the CSS from each other, and a reviewer cannot open a stylesheet on its own. Nothing about the string makes it faster at runtime than a file. Both are source. Compilation associates both with the component.

## Several inline stylesheets

The payment summary in [multiple-inline-styles.component.ts](./examples/multiple-inline-styles.component.ts) passes an array of two strings. Each string is a stylesheet. Both are styles of `PaymentSummary`. The array does not create two components, and it does not create two HTML `style` attributes.

The first string sets a light border on `.payment-summary`. The second sets padding and a darker border on the same class. Specificity is equal, so source order decides. The later string wins for `border-color`. That is the CSS cascade, documented by [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade), applied to styles that happen to have been written as two metadata strings. Splitting the strings can isolate a base rule from a later adjustment. As the CSS grows, files are easier to navigate than an array of long strings. The array is a legal shape of `styles`. It is not a reason to keep a large design inside the class file.

## `styleUrl` and an external stylesheet

`styleUrl` is one string. The API describes it as one relative path, or an absolute URL, for a file containing a CSS stylesheet to use in this component. The current CLI shape uses this property when a component has one stylesheet. It is the property the incident panel uses.

```typescript
templateUrl: './incident-panel.component.html',
styleUrl: './incident-panel.component.css',
```

The path is relative to the component file, the same way `templateUrl` is. `./incident-panel.component.css` means the file beside `incident-panel.component.ts`. A path that walks into a folder that does not exist is a build error, not a missing network request. Colocation keeps that relative path short and makes the owner obvious: the class, the template, and the CSS of the incident panel live in [external-styles](./examples/external-styles/).

The panel's template states the severity as the word High. The class `incident-severity` only emphasizes that word. Color is not the signal. A reader who cannot distinguish the border still reads the severity.

When Angular compiles the component, the styling guide says these styles are emitted with the component's JavaScript output. They participate in the JavaScript module system. Rendering includes them, including for a component that is loaded later. In a typical compiled application there is no extra HTTP request for `incident-panel.component.css` at runtime. The build already read the file. This repository does not run that build. The file remains source you can read.

A separate file is the better default once the template has its own file. The CSS can be reviewed without scrolling past the class. The limitation is only the extra file, which is small compared with a stylesheet buried in a string.

## `styleUrls` and more than one file

`styleUrls` is a `string[]`. Each entry is a relative path or an absolute URL. The analytics dashboard lists two:

```typescript
styleUrls: [
  './analytics-dashboard.component.css',
  './analytics-dashboard-layout.css',
],
```

The first file owns color, type, and borders. The second owns grid, gap, and padding. Both sets of rules are styles of `AnalyticsDashboard`. They participate in one cascade. Where specificity is equal, the later file wins. The layout file is listed second, so its padding is the later declaration for `.metric`.

`styleUrl` and `styleUrls` are not two names for the same property. One is a string. The other is an array. The compiler rejects a component that sets both. The diagnostic text is: `@Component cannot define both styleUrl and styleUrls. Use styleUrl if the component has one stylesheet, or styleUrls if it has multiple.` `styleUrls` is a current property. It is not a legacy alias. Use `styleUrl` for the incident panel's single file. Use `styleUrls` for the dashboard's pair. Do not set them together and delete one later.

Two files help when the responsibilities are genuinely different and each file stays small. They hurt when a reader has to open both to understand one class, or when the same property is set in both and only source order explains the result. The dashboard split is an illustration of the property. A component this small could also live in one file.

## Inline source and external files

The choice is where the source lives. It is not a choice between CSS and something else, and it is not a choice the browser sees after compilation.

| | Inline `styles` | External `styleUrl` or `styleUrls` |
| --- | --- | --- |
| File organization | CSS sits in the class file | CSS sits beside the class |
| Readability | Clear while the rules are few | Clear when the template already has its own file |
| Maintainability | A long string is hard to review | A file can be opened on its own |
| Separation of concerns | Structure and appearance share one file | Structure and appearance can be reviewed apart |
| Developer experience | No path to keep in sync | The path must stay correct and relative |
| Small components | A natural fit | Also fine, and consistent with a project convention |
| Complex components | The class file becomes a stylesheet | The usual place for the CSS |
| Reusability | Rules are not a shared file | A file is still this component's CSS, not a global sheet |
| Compilation and runtime | Emitted with the component | Read at build time and emitted with the component |

There is no line count that forces the switch. Move to a file when the CSS is no longer comfortable next to the class, or when the project keeps every template in a file and the styles should follow. Do not choose the string because it seems faster. After compilation, both are component styles.

```mermaid
flowchart LR
  subgraph inlinePath [Inline source]
    stylesProp["styles string or string array"]
  end
  subgraph filePath [External source]
    oneFile["styleUrl: one path"]
    manyFiles["styleUrls: several paths"]
  end
  compiled["CSS associated with the component"]
  stylesProp --> compiled
  oneFile --> compiled
  manyFiles --> compiled
```

## Global styles and component styles

A global style is CSS the application includes for the whole document. In an Angular CLI workspace, the build options have a `styles` array. The [workspace configuration](https://angular.dev/reference/configs/workspace-config) describes it as an array of style entries to add to the global context of the project. A new application typically lists one file there, often `src/styles.css`.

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

That block is documentation of the shape. This repository has no `angular.json`, and creating one would pretend the lesson is an application.

[global-styles.css](./examples/global-vs-component-styles/global-styles.css) is a normal stylesheet with a descriptive name. The name does not register it. Until a real application's `styles` array includes it, the browser never sees it. The transaction status component reads `var(--fin-color-text)` and the related tokens. Those `var()` functions resolve only when the custom properties exist, which they do when the global file is actually included.

```mermaid
flowchart TB
  registered["Stylesheet listed in the build styles array"]
  globalCss["Global CSS in the document"]
  componentCss["CSS associated with one component"]
  cascade["Browser cascade"]
  painted["Painted component view"]
  registered --> globalCss
  globalCss --> cascade
  componentCss --> cascade
  cascade --> painted
```

Under the default scoping, a component's own styles are associated with that component's template. The styling guide says those styles do not leak out to other components, and that global styles may still affect elements inside the component. The same guide says Angular does not guarantee that component styles override styles coming from outside. When specificity is equal, source order and the rest of the cascade still apply. A component rule is not a special winner.

| | Global styles | Component styles |
| --- | --- | --- |
| Scope | The application, once registered | The component they are declared on, under the default scoping |
| Purpose | Shared type, tokens, and document defaults | The appearance of one view |
| Configuration | The workspace build `styles` array | `styles`, `styleUrl`, or `styleUrls` |
| Style application | Ordinary CSS in the document | Included when the component is rendered |
| CSS inheritance | Inherited properties and custom properties flow into components | A component can read inherited values, including custom properties |
| Specificity | Ordinary specificity | Ordinary specificity; a component rule does not automatically win |
| Reusability | The right place for a token many views share | The right place for a rule one view owns |
| Unintended change | A broad selector restyles views the author did not open | A rule stays with its component under the default scoping |
| Typical use | Typeface, color tokens, spacing scale | Card padding, a local heading size, a local grid |
| Maintainability | Stable when the file stays small and the selectors stay narrow | Stable when the file sits beside the component and avoids `!important` |

Actual results still depend on the CSS rules and on the component's encapsulation settings. Those settings are the subject of the next lesson. This one only needs the default: component styles are scoped to the component, global styles can still reach in, and the cascade decides collisions.

## Introductory scoping

Angular associates styles with a component so that two components can both use a class named `status` without styling each other. The incident panel's `.incident-panel` and the transaction view's `.transaction-status` are different classes in any case. Even if they shared a class name, the default behavior keeps each component's rules with its own template.

That boundary is not a wall against global CSS. A `body` rule for the typeface still inherits into the panel, because `font-family` is an inherited property and the panel does not set a different one. A global custom property on `:root` is visible inside the component for the same reason: custom properties inherit, as [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables) describes. Inheritance is browser behavior. Angular does not block it by having a component stylesheet.

The encapsulation modes, including how the default mode rewrites selectors, are not part of this lesson. Neither is `::ng-deep`. The styling guide strongly discourages new use of `::ng-deep`. New code should style the elements the component owns.

## How the pieces are processed

The processing note walks the path from metadata to pixels: [style-processing.md](./examples/style-processing.md). The short form is enough to place the rest of the lesson.

Source CSS, or SCSS that a configured build compiles to CSS, is read because the metadata named it. The compiler emits the CSS with the component. Rendering includes it. The browser applies it. Inline source is not a faster path than a file. Angular does not evaluate every declaration in the browser's place.

A lazy-loaded component is the same mechanism. Its styles are part of its compiled output, so they are available when that component renders. They are not a second global file that had to be listed in advance.

## CSS, preprocessors, and the cascade

The language the browser understands is CSS: rules, selectors, and declarations. A stylesheet is a file, or a string, full of those rules. Angular metadata points at that source. The painted page is the browser's result after the cascade.

The cascade, in the sense [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade) uses, resolves conflicting declarations by origin and importance, then by specificity, then by source order. [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity) is why `.transaction-status p` beats `p` when both set a color. Source order is why the payment summary's second string can replace the border color of the first. `!important` raises importance and should stay rare. It is a way to stop the cascade from doing its job, and the next change has to shout louder.

Inheritance is separate. Properties such as `color` and `font-family` take a value from a parent when the element does not set one. Custom properties inherit too. A token on `:root` is available in a component without copying the token into the component file. A component that sets the property locally uses its own value.

Sass is a stylesheet language that compiles to CSS. SCSS is the syntax that looks like CSS, with braces and semicolons. The indented Sass syntax is a different spelling of the same language and is not valid in a `.css` or `.scss` file. The browser never applies SCSS. Variables that start with `$` exist only during compilation. Nesting compiles to ordinary selectors.

Angular's styling guide says Angular works with any tool that outputs CSS, including Sass, Less, and Stylus. The workspace `inlineStyleLanguage` option accepts `css`, `less`, `sass`, or `scss`, and defaults to `css`. An external `.scss` file is preprocessed when the application build is set up for it and Sass is available. The appointment card assumes that kind of build. This repository has no such configuration and no Sass installed. The `.scss` file is source for reading, not CSS this project can compile.

Less and Stylus are the same kind of optional preprocessor. They are not a second styling system to learn here. CSS is enough for the other examples, and it is enough for many applications. Reach for SCSS when a configured codebase already uses it for nesting or compile-time values. Prefer custom properties when the value must exist at runtime and inherit.

## Tokens and design systems

A design token is a named value: a text color, a border color, a spacing step. CSS custom properties are the mechanism this lesson uses, because the browser understands them and they inherit. The financial example defines `--fin-color-text`, `--fin-color-border`, and `--fin-space-md` in the global file, and the transaction component consumes them.

A design system is the larger agreement: which tokens exist, which patterns repeat, and which components own which layouts. Angular does not ship that agreement. Component styles are how an application implements the parts of it that belong to one view. The organization note, [style-organization.md](./examples/style-organization.md), places global tokens, component CSS, and that agreement in SaaS dashboards, banking screens, healthcare schedules, commerce orders, and AI monitoring pages. It does not install a component library or a utility framework.

## The metadata properties

| | `styles` | `styleUrl` | `styleUrls` |
| --- | --- | --- | --- |
| Purpose | Inline stylesheets in the metadata | One external stylesheet | Several external stylesheets |
| Accepted type | `string` or `string[]` | `string` | `string[]` |
| Source location | Inside the class file | A path relative to the component file | Paths relative to the component file |
| How many | One string, or one entry per string in the array | One file | One file per array entry |
| Typical use | A small component | The usual one-file component | A split that has a real reason |
| Advantage | No path, CSS visible beside the template | The CSS has its own file | Responsibilities can be separated |
| Limitation | A long string is hard to maintain | One file only; do not also set `styleUrls` | Conflicts across files follow source order |
| Example | `styles: '.plan { padding: 1rem; }'` | `styleUrl: './incident-panel.component.css'` | `styleUrls: ['./a.css', './b.css']` |

Passing an array to `styleUrl` is the wrong type. Passing a string to `styleUrls` is the wrong type. Setting both file properties is rejected. `styles` remains valid as either a string or an array. None of these properties is the HTML `style` attribute.

## The examples

**Subscription card.** [inline-styles.component.ts](./examples/inline-styles.component.ts) is an enterprise SaaS plan. `styles` is one template literal. `.subscription-card` sets the border, the padding, the measure, the text color, and the typeface. `h2` and `p` set margins and the heading size. Angular associates that string with `SubscriptionCard`. The classes in the template are the hooks the selectors use. There is no `style` attribute.

**Payment summary.** [multiple-inline-styles.component.ts](./examples/multiple-inline-styles.component.ts) is a FinTech authorization. The array's first string paints a light border. The second replaces the border color and adds padding, the heading, and the paragraphs. Both strings are this component's CSS. The later equal-specificity border wins. The template stays static.

**Incident panel.** [external-styles](./examples/external-styles/) is a cybersecurity incident. `templateUrl` and `styleUrl` point at the sibling HTML and CSS. The description list holds the reference, the severity word High, the detection date, and the status Contained. The CSS lays out the list and emphasizes the severity class without using color as the only severity signal. The relative paths resolve from the component file. A compiled application inlines that CSS into the component output rather than fetching it when the panel appears.

**Analytics dashboard.** [multiple-stylesheets](./examples/multiple-stylesheets/) is a static operations view: monthly revenue, active subscriptions, conversion rate, and customer retention. `styleUrls` lists the visual sheet and then the layout sheet. There is no `styleUrl` on the same class, because the compiler rejects the pair. There is no chart.

**Appointment card.** [scss-styles](./examples/scss-styles/) is a HealthTech appointment. The SCSS file sets `$card-border` and `$card-padding`, nests `h2`, `dl`, and `.location` under `.appointment-card`, and uses those variables in the border and padding. A compatible build would emit CSS such as a `.appointment-card` rule and a `.appointment-card h2` rule, with the variables already replaced. The browser would see that CSS. It would not see `$card-border`. This repository cannot perform that step.

**Transaction status.** [global-vs-component-styles](./examples/global-vs-component-styles/) is another FinTech view, kept separate from the payment summary so global tokens have a component that consumes them. The global file defines the tokens and a `body` typeface. The component file uses the tokens for color, border, padding, and surface, and sets its own heading size. Registering the global file is an application concern, shown as a JSON illustration above, not as a file in this repository.

**Processing and organization.** [style-processing.md](./examples/style-processing.md) explains each stage of the diagram. [style-organization.md](./examples/style-organization.md) explains how a product splits global tokens from component CSS without building a design system.

## Mistakes

[common-mistakes.ts](./examples/common-mistakes.ts) keeps every incorrect sample in a comment and ends with one valid `styles` string.

Misspelling `styles`, `styleUrl`, or `styleUrls` is a framework error. Angular does not read a property named `style`. A CSS object is the wrong type for `styles`. An array is the wrong type for `styleUrl`. A bare string is the wrong type for `styleUrls`. Both file properties together are rejected. A path to a missing file, or a relative path that does not match the directory, fails when the compiler reads resources.

Treating a `style` attribute as component CSS confuses two mechanisms. Assuming component CSS is global ignores the default scoping. Assuming it always overrides global CSS ignores the cascade. `!important` is a maintainability problem. A large inline string is a maintainability problem, not a faster stylesheet. SCSS in the browser, or indented Sass inside a `.css` file, is a CSS error. Copying the same hex into every component is duplication a custom property would remove. A Sass variable and a custom property are not interchangeable. `::ng-deep` is discouraged for new code.

## Practices

Keep component CSS about that component. Put shared tokens in a registered global stylesheet and consume them with `var()`. Use `styleUrl` for one file and `styleUrls` for several, and never both. Prefer a file once the template has a file. Keep selectors short and class names descriptive. State status in text, and use color only as a reinforcement. Leave `!important` and `::ng-deep` out of new styles. Let the cascade work. Do not expect a component rule to beat a global rule when specificity and order say otherwise.

## Where this pays off

An enterprise SaaS subscription card can keep a few rules inline while the rest of the product uses files. A security console colocates each incident view with its CSS so a severity label stays text. A payments screen reads shared tokens so settled and authorized states do not invent new grays. An analytics page can split layout from visual rules when the split stays honest. A clinic card can live in SCSS when the application already compiles SCSS, and in CSS when it does not. In each case the Angular concept is the same. The metadata names the CSS, compilation associates it with the component, and the browser paints the result.

## Takeaways

- Component styles are CSS Angular associates with one component. The browser applies that CSS.
- `styles` is a string or an array of strings in the class file. A template literal is a convenient string, not a different property.
- `styleUrl` is one path. `styleUrls` is an array of paths. The compiler rejects setting both. `styleUrls` is current.
- Paths are relative to the component file. Colocate the CSS with the class.
- In a typical compiled application the CSS is emitted with the component's JavaScript, including for a component loaded later. Inline source is not a faster runtime path.
- A file named like a global stylesheet is global only after the build `styles` array includes it.
- Under the default scoping, component styles stay with that component, and global styles can still affect it. The cascade, not the metadata, picks the winning declaration.
- Custom properties inherit and suit shared tokens. Sass variables exist only at compile time. SCSS must be compiled, and this repository does not compile it.
- The HTML `style` attribute is not the `styles` metadata.

## References

- [Angular Developer Roadmap](https://roadmap.sh/angular), for the placement of this topic.
- [Styling components](https://angular.dev/guide/components/styling), for component CSS, inclusion with the component, global styles reaching into the default scoping, and preprocessors. Built from Angular 22.3.3.
- [Anatomy of a component](https://angular.dev/guide/components), for `styleUrl` paths relative to the component.
- [`@Component`](https://angular.dev/api/core/Component), for the types of `styles`, `styleUrl`, and `styleUrls`. Built from Angular 22.3.3.
- [Workspace configuration](https://angular.dev/reference/configs/workspace-config), for the build `styles` array and `inlineStyleLanguage`.
- [Angular style guide](https://angular.dev/style-guide), for project consistency around component files.
- [Angular repository](https://github.com/angular/angular), for the compiler rule that `styleUrl` and `styleUrls` cannot both be set, and for release 22.3.3.
- [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS), [the cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade), [specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity), and [custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables).
- [Sass documentation](https://sass-lang.com/documentation/), for SCSS, nesting, and variables that compile away.
