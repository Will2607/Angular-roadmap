# Component Templates

A component template is the fifth topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Metadata](../03-metadata/README.md) established that a component has one template source, named by `template` or `templateUrl`. [Selectors](../04-selector/README.md) established that a matching element is the host. This lesson is about the template itself: the source that describes the view, how that source is written, and how compilation turns it into DOM inside the host.

Interpolation, bindings, control flow, and content projection are named only where a template cannot be distinguished from ordinary HTML without them. The examples stay static. The files under `examples/` are independent reading references. They are not an application. Nothing in this lesson was compiled or executed.

**Verified on 15 December 2026.** Angular 22 is the active major. The latest stable release is 22.3.3, published on 9 December 2026. Template behavior was checked against the [templates guide](https://angular.dev/guide/templates), the [whitespace guide](https://angular.dev/guide/templates/whitespace), the [components guide](https://angular.dev/guide/components), and the [`@Component` API](https://angular.dev/api/core/Component). Those pages were built from 22.3.3.

## What a template is

A template is the source description of one component's view. The [templates guide](https://angular.dev/guide/templates) calls it a chunk of HTML, usually stored in the `template` property of the class file or in an `.html` file. It describes which elements, text, and nested components make up the view.

The template is not the view. The view is what appears inside the host after Angular renders. The template is not the host element either. The host is the element a parent wrote, chosen by the selector. The template is not a DOM node, and it is not a string the browser parses as a document. It is the text the Angular compiler reads so it can generate rendering instructions. Those instructions create DOM nodes inside the host when the component is rendered.

That distinction is the one this lesson keeps returning to. An AI monitoring heading written as `'<h2>Model monitoring: Atlas Forecast</h2>'` is source. The `h2` element in the document exists only after rendering. Editing the string changes the source the next build will compile. It does not reach into an already built node and replace it by itself.

## Why components have templates

The class can hold the facts and the operations that belong to a region. It cannot, by itself, tell the framework what structure to put on the screen. A method that assembles HTML with string concatenation hides the structure in code the compiler does not treat as a view. Reviewers cannot see the heading hierarchy. The compiler cannot check the markup as a template. Accessibility tools cannot be reasoned about from a chain of concatenations.

A template exists so the structure has a declaration. The transaction summary's article, its description list, and its labels are visible as markup. The compiler can parse that markup, drop the whitespace that only existed to indent it, and emit instructions that create the corresponding nodes. The class stays the place for behavior. The template stays the place for structure.

The [components guide](https://angular.dev/guide/components) states the requirement from the outside: every component has an HTML template. A component is a directive that always has a template. Without one, there is no view to render inside the host, and the compiler reports that `@Component` is missing a template.

## What problems templates solve

**Structure stops being an accident of code.** A product details region that is built by appending strings drifts. A label is forgotten in one branch. A template is one description of that region, whether it lives in the class file or beside it.

**The view can be compiled.** Angular compiles templates into JavaScript so it has an internal understanding of the application. The templates guide names the practical result: rendering optimizations the framework can apply because it understood the template in advance. A string pasted into the document at runtime with the browser's HTML parser does not give Angular that understanding. The compiler's instructions do.

**The same description serves every instance.** One product-details template describes the view. Each product on a listing is another instance of the component, with that same compiled view. The template is not copied into each instance as a private document.

**Regions compose.** A subscription overview template can contain the selector of a status component. The overview does not reimplement the status markup. Composition is how a large screen stays a tree of views rather than one file that owns every paragraph.

## What a template is responsible for

The template owns the structure of the view: the elements, their order, the static text, and the child components it places. It is the right place to choose a `section` rather than a `div`, and to put a heading where the document outline needs one.

It is not responsible for the selector. That is metadata, and the parent uses it to create the host. It is not responsible for the instance's fields and methods. Those live on the class. It is not responsible for fetching a model score, settling a payment, or reading a clinic schedule. Those examples use static fictional facts so the template's job stays visible. A later lesson connects class data to the template. This one does not.

A useful review question follows from that boundary. If the change is the shape of the region, edit the template. If the change is a fact about one model, one transfer, or one appointment, it does not belong in a second copy of the markup. If the change is which element hosts the component, edit the selector, not the template's outer text. The template has no outer document of its own.

## Class, metadata, selector, template, host, and DOM

Six things are easy to collapse into "the component." They answer different questions.

| Piece | Question it answers |
| --- | --- |
| TypeScript class | What can one instance know and do? |
| Metadata | How is the component configured, including which template source it has? |
| Selector | Which element in a parent template is the host? |
| Template | What structure should the view have? |
| Host element | Which DOM element receives that view? |
| Rendered view and DOM | Which nodes exist inside the host after rendering? |

```mermaid
flowchart TB
  classNode["Component class"]
  metadata["Component metadata"]
  selector["Selector"]
  template["Template source"]
  host["Host element"]
  view["Rendered view in the DOM"]
  metadata --> classNode
  metadata --> selector
  metadata --> template
  selector --> host
  template --> view
  host --> view
```

The class is declared in TypeScript. The decorator's object is the metadata. The selector and the template source are properties of that object. At runtime, a parent element that matches the selector becomes the host, one instance is created, and the compiled template is rendered inside the host. The [host element guide](https://angular.dev/guide/components/host-elements) states that last part directly: the template's contents are rendered inside the host element.

For the model summary, the parent writes `<ai-model-summary>`. That element is the host. The template's `h2` is rendered inside it. The string `'<h2>Model monitoring: Atlas Forecast</h2>'` never appears as a text node. The `h2` node does, as a child of the host, because rendering executed the instructions the compiler produced from the string.

The DOM is the browser's node tree, documented by the [DOM reference](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model). Angular creates and updates nodes in that tree. It does not hand the template string to the browser and stop. Compilation is what stands between the source and those nodes.

## The `template` property

`template` is the metadata property that holds the template text inline. The value is a string because the template is source text in the TypeScript file. The [AI example](./examples/inline-template.component.ts) uses one single-quoted string:

```ts
template: '<h2>Model monitoring: Atlas Forecast</h2>',
```

Angular's compiler interprets that string as template syntax. It finds one heading element and the text inside it. It associates that description with `ModelSummary`. When a host matches `ai-model-summary`, rendering creates the heading inside the host.

A single-line inline template fits a small, stable view: a heading, a short status, a single paragraph. It is easy to see beside the class. It becomes a poor fit when the HTML needs structure that is hard to read on one line, when designers and other developers expect to open an HTML file, or when the string accumulates so much markup that the class is no longer the obvious place to look. There is no line count at which Angular requires a move. Readability is the judgment.

The property is optional on the type only because `templateUrl` is the other way to supply the same source. One of the two is required. Both at once are not. The API says that if you provide `template`, you do not also supply `templateUrl`.

## Multiline inline templates

A quoted string in TypeScript cannot contain a raw newline. Building a long template with single or double quotes means either one long line or a chain of concatenations. Both are brittle. A missing `+` or a quote in the HTML ends the string in the wrong place.

A TypeScript template literal, delimited by backticks, may contain newlines and indentation. The [MDN template literal reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) describes that language feature. The [FinTech example](./examples/multiline-template.component.ts) uses it so the article and the description list stay readable inside `template`. The backticks belong to JavaScript. They are not Angular syntax. They are how the string is written in the class file. Once the literal is evaluated, `template` still receives a string.

Backticks also support `${...}` placeholders. That is JavaScript interpolation: the expression is evaluated when the literal is evaluated, as ordinary TypeScript. It is not Angular reading the component instance. This lesson's literal contains no placeholders. Angular interpolation, written with double braces in the template text, is a different feature and a later lesson. Mixing the two is a common accident. A `${reference}` in the class file is TypeScript. It is not how a template displays a field.

Use a multiline literal when the view is still small enough to live with the class and a single line would hide its structure. Avoid it when the HTML is large enough that scrolling through a string is harder than opening a file. The transaction summary is near that line: a description list fits, and a full payment page would not.

## `templateUrl` and external files

`templateUrl` names an external template file. The [e-commerce example](./examples/external-template/product-details.component.ts) sets:

```ts
templateUrl: './product-details.component.html',
```

The string is a path, not the HTML. The HTML is the contents of [product-details.component.html](./examples/external-template/product-details.component.html): the product name, SKU, description, price, and availability. The class file stays a class. The view stays markup.

The components guide says `templateUrl` is relative to the directory of the component. `./product-details.component.html` means the file beside `product-details.component.ts`. A path is not resolved from the browser's address bar, from a route, or from the server's website root. `./` makes the sibling relationship obvious. The style guide's reason to colocate the files is the same relationship: the TypeScript, the template, and any styles of one component belong together, so the path stays short and the review stays local.

Angular processes that file as the component's template. The compiler reads it during the build. In a typical ahead-of-time application, the [AOT guide](https://angular.dev/tools/cli/aot-compiler) describes the outcome: external HTML is inlined into the compiled JavaScript, which removes a separate request for the template file at runtime. The browser does not navigate to `product-details.component.html`. Users do not open it as a page. It is source.

Use an external file when the markup benefits from HTML tooling, from a clearer diff, or from being long enough to compete with the class. Avoid splitting a one-line heading into a file only to satisfy a pattern. The framework accepts both shapes. The repository convention in these lessons is `.component.html` next to `.component.ts`. A new CLI project on the current file-name style may use `product-details.html` without the extra suffix. The path in `templateUrl` must match the file you actually have. The suffix is a naming choice. The relative path is the requirement.

## Inline and external templates

```mermaid
flowchart TB
  subgraph inline [Inline]
    classFile["Class file"]
    stringNode["template string"]
    classFile --> stringNode
  end
  subgraph external [External]
    classFile2["Class file"]
    pathNode["templateUrl path"]
    htmlFile["Sibling HTML file"]
    classFile2 --> pathNode --> htmlFile
  end
```

Both arrows end at one template source. The left side stores the text in the class file. The right side stores a path, and the text lives in the HTML file. The compiler reads whichever source the metadata names.

| | Inline `template` | External `templateUrl` |
| --- | --- | --- |
| Configuration property | `template` | `templateUrl` |
| File organization | The view text is inside the class file. | The view text is a colocated HTML file. |
| Syntax | A TypeScript string. Backticks when it spans lines. | An HTML fragment. |
| Readability | High while the view is small. | High when the markup has real structure. |
| Maintainability | Edits stay in one file until the string dominates it. | Markup diffs stay in the HTML file. |
| Separation of concerns | Structure and class share a file. That is reasonable for a small region. | Structure and class are neighbors. The class does not contain the page. |
| Developer experience | No second file to open. | Editors treat the file as HTML. |
| Code navigation | Search finds the markup inside the class. | The path in metadata points at the file. |
| Size and complexity | Fits a heading or a short list. | Fits a product description, a form's static skeleton, a dashboard region. |
| Small components | Appropriate. | Optional. A separate file for one heading adds navigation without adding structure. |
| Enterprise components | Appropriate for a focused status or heading. | The usual place for a view several people edit. |
| Compilation and runtime | Compiled as the template source. | The file is read at build time and compiled as the same kind of template source. Runtime does not fetch it as a page. |

Neither column is a framework requirement about speed. After compilation, both are rendering instructions. Choose the column that keeps the view readable. Keep the HTML file next to the class when you use `templateUrl`. Follow the names the repository already uses.

## How a template becomes a view

[template-processing.md](./examples/template-processing.md) follows the source through parsing, compilation, instructions, instantiation, and the DOM. The short form is this.

```mermaid
flowchart LR
  meta[Component metadata]
  source[Inline or external template]
  parser[Template parser]
  compiler[Angular compiler]
  instructions[Rendering instructions]
  runtime[Instantiation and rendering]
  dom[DOM]
  meta --> source --> parser --> compiler --> instructions --> runtime --> dom
```

The metadata selects the source. The parser understands it as a template, not as a browser document. The compiler emits instructions. Ahead-of-time compilation, the default since Angular 9, does that work in the build. At runtime Angular instantiates the class for a matched host and runs the instructions, which create DOM nodes inside the host. The original string is not inserted into the page.

Inline and external templates meet at "source." They do not meet at two different renderers. Comments in the source are not part of the rendered output. A child selector in the source becomes that child's host, and that child's own template supplies the nodes inside it.

## HTML and Angular template syntax

[html-vs-angular-templates.md](./examples/html-vs-angular-templates.md) compares a browser document with a component template. Angular templates extend HTML. They are compiled by Angular. The browser then displays the DOM Angular created.

The extensions, only as names, are interpolation, property binding, event binding, control flow, and template expressions. This lesson's examples do not use them. They matter here because they explain why a template is not "just HTML the browser will run." Attributes that contain `[` or `(`, and the `@` character, are meaningful to the compiler. A literal `@` is escaped as `&commat;` or `&#64;`. A component tag may be self-closed. Comments in the template source do not appear in the output.

The limits matter for the same reason. A `script` element is not supported. The compiler removes it. Template expressions are a restricted language: the [expression syntax guide](https://angular.dev/guide/templates/expression-syntax) disallows `new`, declarations, and bitwise operators, and it limits assignment to event statements. A template is not a script, and it is not a place to construct objects. Static text in these examples is text. It is not an expression.

## Composition

A template can contain another component by writing that component's selector. The [SaaS overview](./examples/template-composition/subscription-overview.component.html) contains the plan, the billing cycle, the renewal, and `<saas-subscription-status>`. The status component, in [subscription-status.component.ts](./examples/template-composition/subscription-status.component.ts), has its own template: a paragraph whose text is `Active`. The overview class lists `SubscriptionStatus` so the compiler can resolve that selector. That list is the minimum needed for the example. It is not a tour of the `imports` property.

```mermaid
flowchart TB
  overview["saas-subscription-overview host"]
  overviewView["Overview template"]
  statusHost["saas-subscription-status host"]
  statusView["Status template"]
  overview --> overviewView
  overviewView --> statusHost
  statusHost --> statusView
```

The overview's rendered view includes its own description list and, where the selector was written, the status host. Inside that host, the status template is rendered. The parent template does not contain the word `Active`. The child template does. Identifying the nested component is the same selector match as any other host: the compiler matches `saas-subscription-status` in the overview template and associates it with `SubscriptionStatus`.

Composition is how a reusable status stays one definition. An account page and a billing page can each write the selector. They do not each paste the paragraph. This example does not pass data into the child and does not project the parent's content into it. The child view is entirely the child's template.

## Semantic HTML

The browser and assistive technology use element names as structure. A `div` is a generic container. A `section` is a region. An `h2` is a heading in the document outline. A `dl` is a list of names and values. A `time` element can carry a machine-readable date. The [HTML reference](https://developer.mozilla.org/en-US/docs/Web/HTML) is the vocabulary. Angular does not replace it. A template that uses the vocabulary gives the rendered DOM that structure, because rendering creates those elements.

The [appointment summary](./examples/semantic-template/appointment-summary.component.html) uses `section`, `header`, `h2`, `dl`, `dt`, `dd`, `time`, and `p` for a fictional cardiology appointment. The heading is an `h2` because this card is a region under a page title, not a second document. Repeating `h1` in every component flattens the outline. A meaningful hierarchy is the page's outline, and each template contributes the level that fits its place.

Generic `div` elements are appropriate when there is no better element. They are a poor default for every label, every value, and every region. The transaction summary and the product details use a description list for the same reason: the rendered nodes say which text is a name and which text is a value. Semantics help the people reading the source and the people using the rendered page. This is not a full accessibility review. It is the structural part that belongs to the template.

## Whitespace

Authors indent templates so people can read them. Angular's default is to treat much of that indentation as unnecessary. The [whitespace guide](https://angular.dev/guide/templates/whitespace) separates two cases.

Whitespace between elements is the newlines and indentation around tags. Preserving it would create text nodes that exist only because the file was formatted. Angular ignores that whitespace by default, so rendering does less work. The Component API shows the compiled result of the default. This source:

```html
<button>Action 1</button>  <button>Action 2</button>
```

is compiled as:

```html
<button>Action 1</button><button>Action 2</button>
```

The two spaces between the buttons do not become a text node.

Collapsible whitespace inside text is a run of spaces or newlines in a text node. A browser already collapses that run to a single space when it displays ordinary HTML. Angular collapses it while compiling, so the extra characters are not sent to the browser. This source:

```html
<p>Hello         world</p>
```

is treated as a single space between the words. That compile-time collapse is Angular's processing. The browser's own collapsing is a separate, later rule about how it displays text. Angular's choice avoids creating the extra characters and the extra nodes in the first place. The browser rule would still apply to text that does reach the DOM.

The default of `preserveWhitespaces` is `false`, and it has been since Angular 6, unless compiler options override it for the project. Setting `preserveWhitespaces: true` on a component keeps the template's whitespace. The API and the whitespace guide both warn that this can produce many more nodes and slow rendering. Leave it unset unless a particular view needs the source whitespace. This lesson does not change compiler options. The component property is the local switch the API documents.

`&ngsp;` is an entity Angular replaces with one preserved space. The API's example compiles `<a>Spaces</a>&ngsp;<a>between</a>` so that a space remains between the links. Several `&ngsp;` entities in a row still collapse to one space when `preserveWhitespaces` is `false`. The API also says the compiler does not apply this removal inside elements where whitespace is significant, such as `pre` and `textarea`.

The indentation in the transaction summary, the product details, and the appointment summary is for readers of the source. Under the default, the gaps between those elements are not a pile of text nodes in the rendered view.

## Readability, maintenance, and separation of concerns

A readable template is one a colleague can scan as structure. Indentation, semantic elements, and one region per component serve that scan. An inline string serves it while the structure is short. An external file serves it when the structure is the thing under review.

Separation of concerns here is modest. The class is the component's behavior and state. The template is the view's structure. Metadata connects them and names the host. Putting markup in string concatenation, or putting a script element in the template, breaks that split. So does copying the same status block into every parent instead of composing a component.

Enterprise teams keep the files together and the convention stable. This repository uses `.component.html`. A generated project may omit that suffix. Either is coherent if the `templateUrl` path and the neighbors agree. Inconsistent paths are how a missing file enters a build.

There is no mandatory size limit. A heading stays inline. A product details fragment earns a file. A subscription overview earns a file because it composes another component and a description list. The recommendation is practical. The requirement is one template source the compiler can read.

## Mistakes

[common-mistakes.ts](./examples/common-mistakes.ts) keeps each problem in a comment.

Setting `template` and `templateUrl` together is a configuration error. The API allows one source. A `templateUrl` that walks to the wrong directory, or that names a file which is not there, is a configuration error. The compiler resolves the path from the component file and reads it at build time. `templateURL` or `html` is a syntax problem: those are not properties of the metadata object.

A newline inside single or double quotes is a TypeScript syntax error. A broken chain of quoted pieces is the same family of mistake. A backtick literal is the correction when the template stays inline.

Treating the template string as a DOM element confuses the source with the result. Assigning a created element to `template` is the wrong type of value. The correction is HTML text.

Treating `templateUrl` as a website, or writing the HTML file as a full document with `html` and `body`, confuses a fragment with a page. The corrected file is a fragment beside the class.

Expecting the template to run arbitrary JavaScript confuses the template language with a script. `new`, declarations, and a `${...}` placeholder are not how this lesson writes a view. A `script` element is unsupported and is removed by the compiler.

A function that returns HTML at runtime is not a template the compiler has compiled. The source has to be in the program that is compiled. A very large inline string, and a status paragraph copied into every parent, are maintainability problems. Move the large view to a file. Replace the copy with the child component's selector.

The exported `ModelStatus` component at the bottom of the file is the corrected shape for a small view: one `template` string and a heading.

## Enterprise use

**An AI product.** Model monitoring starts as a heading: `ai-model-summary`, one inline string. The region is obvious, and a separate HTML file would only repeat it. When the same console later adds a card with several facts, that card can move to a colocated template without changing what a template is.

**FinTech.** A transaction summary is a description list of reference, amount, currency, status, and payment method. A multiline literal keeps that list readable next to a still-small class. The values in the example are static fiction. A production screen would not settle a payment from the template. The template would describe the structure, and the class or another layer would supply the facts, in a later lesson.

**E-commerce.** Product details are a fragment other people edit: name, SKU, description, price, availability. `templateUrl` points at the sibling HTML file. The storefront build compiles that file. Shoppers do not request `product-details.component.html` as a page.

**Enterprise SaaS.** The subscription overview owns the plan, the cycle, and the renewal. The status is a child component. Billing and account screens can both write `saas-subscription-status` instead of duplicating the status markup. The overview template is the composition.

**HealthTech.** An appointment summary uses a section, a heading, a description list, a `time` element, and a location paragraph. The schedule's DOM then has a structure a reviewer and an assistive technology can both recognize. The heading level fits a card under a page title.

The same choices apply in logistics, insurance, energy, industrial monitoring, and compliance work. A milestone, a policy, a generation mix, a sensor reading, or a control result is a region with one template source. Small regions stay inline. Structured regions get a colocated file. Shared regions become child selectors. The template remains the description of the view, compiled into instructions, rendered inside the host.

## Key takeaways

- A template is the source description of a component's view. It is not the class, not the instance, not the host, and not the DOM.
- Angular compiles that source into rendering instructions. Rendering creates DOM nodes inside the host. The framework does not paste the HTML string into the browser as a document.
- `template` holds the string. `templateUrl` names a file relative to the component. One of them is required. Both together are not.
- Backticks are a TypeScript way to write a multiline string. `${...}` is JavaScript interpolation. It is not Angular template syntax.
- In a typical ahead-of-time build, an external template is read at compile time and inlined. The browser does not fetch it as a page. Inline and external templates are not two runtime speeds.
- A template may compose another component by writing its selector. The child view comes from the child's template.
- Semantic elements are the structure of the rendered DOM. Prefer them to a stack of generic containers, and choose heading levels that fit the page.
- Angular removes unnecessary whitespace by default. `preserveWhitespaces: true` keeps it and can create many extra nodes. `&ngsp;` preserves a single space.
- Keep small views inline, move structured views to a colocated HTML file, and do not treat a line count as a framework rule.

## Examples

The references are independent of earlier lessons. The `.component.` file names follow this repository.

**[inline-template.component.ts](./examples/inline-template.component.ts)** is an AI model summary. One single-quoted `template` string is a heading. The selector `ai-model-summary` is the host that heading is rendered inside.

**[multiline-template.component.ts](./examples/multiline-template.component.ts)** is a FinTech transaction summary. A backtick literal holds an article and a description list of static transfer facts.

**[external-template/product-details.component.ts](./examples/external-template/product-details.component.ts)** points `templateUrl` at [product-details.component.html](./examples/external-template/product-details.component.html). The HTML fragment is a static e-commerce product: name, SKU, description, price, and availability.

**[template-composition/subscription-overview.component.ts](./examples/template-composition/subscription-overview.component.ts)** and [subscription-overview.component.html](./examples/template-composition/subscription-overview.component.html) are a SaaS overview. The template includes [subscription-status.component.ts](./examples/template-composition/subscription-status.component.ts). The overview lists that class so the nested selector can be compiled.

**[semantic-template/appointment-summary.component.ts](./examples/semantic-template/appointment-summary.component.ts)** uses [appointment-summary.component.html](./examples/semantic-template/appointment-summary.component.html) for a HealthTech appointment: section, header, heading, description list, time, and location.

**[template-processing.md](./examples/template-processing.md)** walks from metadata to the DOM and explains why the inline and external forms meet at compilation.

**[html-vs-angular-templates.md](./examples/html-vs-angular-templates.md)** compares HTML documents with Angular templates, including the syntax Angular adds and the `script` element it does not accept.

**[common-mistakes.ts](./examples/common-mistakes.ts)** comments configuration errors, syntax errors, and maintainability problems. `ModelStatus` is the corrected one-line template.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path. This lesson covers component templates only.
- [Templates](https://angular.dev/guide/templates) — a template as the HTML of a view, compilation to JavaScript, differences from HTML, and the unsupported `script` element. Built from Angular 22.3.3. Consulted 15 December 2026.
- [Whitespace in templates](https://angular.dev/guide/templates/whitespace) — whitespace between elements, collapsible whitespace in text, `preserveWhitespaces`, and `&ngsp;`.
- [Anatomy of a component](https://angular.dev/guide/components) — every component has a template, and `templateUrl` is relative to the component directory.
- [Component host elements](https://angular.dev/guide/components/host-elements) — the template is rendered inside the host.
- [`@Component`](https://angular.dev/api/core/Component) — `template` and `templateUrl` as alternatives, and the default whitespace removal since Angular 6, including `&ngsp;` and the exception for `pre` and `textarea`.
- [Expression syntax](https://angular.dev/guide/templates/expression-syntax) — template expressions are not arbitrary JavaScript. `new`, declarations, and bitwise operators are outside the language.
- [Components essentials](https://angular.dev/essentials/components) — components as the units a template composes.
- [Angular style guide](https://angular.dev/style-guide) — colocate a component's TypeScript and template, and keep one concept in a file.
- [Ahead-of-time compilation](https://angular.dev/tools/cli/aot-compiler) — external templates are inlined into the compiled application, which avoids a separate runtime request for the HTML file. AOT has been the default since Angular 9.
- [Angular 22.3.3](https://github.com/angular/angular/releases/tag/v22.3.3) — the latest stable release consulted, published on 9 December 2026.
- [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) and the [HTML specification](https://html.spec.whatwg.org/) — the elements a semantic template uses.
- [Document Object Model](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) — the node tree rendering creates inside the host.
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) — the JavaScript syntax used to write a multiline `template` string, including the difference between that syntax and Angular interpolation.
