# HTML and Angular templates

An Angular template is written in HTML and then compiled by Angular. The browser never receives the template file as a document to parse on its own. It receives the DOM that Angular's rendering creates from the compiled instructions. Most HTML that describes structure is valid template syntax. The [templates guide](https://angular.dev/guide/templates) lists the places where the two languages differ, and it states that a `script` element is not supported.

| | HTML document | Angular template |
| --- | --- | --- |
| Primary purpose | Describe a document the browser parses and displays. | Describe one component's view so Angular can compile it. |
| Syntax | HTML. | HTML, plus Angular syntax the compiler understands. |
| Static content | Text and elements written in the file. | The same, as the source of the view. These examples use only static content. |
| Dynamic content | The browser shows what was written, unless script changes the document. | The template language can connect the view to the component. Interpolation, property binding, event binding, and control flow are that connection. Their syntax is a later lesson. |
| Component composition | Custom tags are unknown unless the platform defines them. | A known component selector is a host for that component's view. |
| Compilation | The browser parses HTML into the DOM. | The Angular compiler parses the template and emits rendering instructions. Ahead-of-time compilation does this at build time. |
| Browser interpretation | The browser is the consumer of the document. | The browser is the consumer of the DOM Angular creates. It does not interpret `templateUrl` as a page. |
| Framework-specific expressions | None. Script is a separate language in a script element. | Template expressions are a restricted language, not arbitrary JavaScript. |
| Rendering | The browser builds and paints nodes from the document. | Angular creates and updates the nodes inside the host from the compiled instructions. |

## What Angular adds

The templates guide describes templates as HTML with additional features: data binding, event listening, variables, and built-in template functions. In practice those features include:

- Interpolation, which places a value in text.
- Property binding, which sets a DOM or component property.
- Event binding, which listens to an event.
- Control flow, which includes or repeats parts of the view.
- Template expressions, the small language inside those features.

This lesson does not use them. The examples stay static so the template remains visible as structure. The reason to name the features here is the boundary: an Angular template is not "HTML that the browser will run," and it is not yet those dynamic features either. It is the source the compiler accepts, and that source may later contain them.

A few parsing rules are already part of reading any template, even a static one. Comments in the template source are not included in the rendered output. A component element may be written self-closed, as in `<saas-subscription-status />`. Characters such as `[` and `(` in attribute names, and `@` in the template, are meaningful to Angular. A literal `@` is written as the entity `&commat;` or `&#64;`. Unnecessary whitespace is collapsed. None of these is a browser HTML rule applied unchanged.

## What a template cannot assume

Not every HTML construct is legal or meaningful in a template.

A `script` element is not supported. The compiler removes script elements. Putting script in a template does not make that script part of the view, and it is not how a component gains behavior. Behavior that belongs to the region lives on the class.

Template expressions are not a JavaScript program. The [expression syntax guide](https://angular.dev/guide/templates/expression-syntax) allows a subset of operators and disallows others, including `new`, bitwise operators, and declarations such as `let`, `function`, and `class`. Assignment is limited to event statements. A template therefore cannot be treated as a place to run arbitrary code, construct objects, or declare helpers. Those limits are why a static string in this lesson is simply text, and why a later lesson has to introduce expressions on their own terms.

The template is also not a document. A fragment without `html` and `body` is the normal form. The application's document already exists. The component contributes a view inside a host.
