# How Angular processes a template

A template is source text. Processing turns that text into the instructions that create a view. Inline templates and external templates enter at the same kind of door. One is a string in the class file. The other is a file named by `templateUrl`. After the compiler has read them, both are the component's template. Neither is faster than the other merely because of where the text was stored. A typical ahead-of-time build compiles both before the browser runs the page.

```mermaid
flowchart LR
  meta[Component metadata]
  source[Inline template or external template]
  parser[Angular template parser]
  compiler[Angular compiler]
  instructions[Generated rendering instructions]
  runtime[Component instantiation and rendering]
  dom[DOM]
  meta --> source --> parser --> compiler --> instructions --> runtime --> dom
```

## Component metadata

The class file declares which template to use. `template` holds the text. `templateUrl` holds a path relative to the component file. The metadata does not contain the rendered nodes. It points at the source the compiler must read. One of those two properties is set. Setting both contradicts the API.

## Inline template or external template

An inline template is already a string in the TypeScript file. An external template is an HTML fragment beside that file. The compiler resolves `./product-details.component.html` from the directory of `product-details.component.ts` and reads the file during the build. The path is not a link the browser navigates, and the running application does not issue a separate request for that HTML file. The [AOT guide](https://angular.dev/tools/cli/aot-compiler) describes this inlining: external templates are included in the compiled JavaScript.

The two forms can describe the same view. The product details article could be pasted into `template` or left in the HTML file. The choice is organization and readability. The purpose, a source definition of the view, is the same.

## Angular template parser

The parser reads the template as Angular template syntax, which is HTML plus the framework's additions. It recognizes elements, attributes, and text. It also recognizes the parts that are not ordinary HTML, such as a component selector, a binding, or a control-flow marker. Those additions are later lessons. What matters here is that the parser's job is to understand the source, including the decision to drop comments from the rendered output and to collapse whitespace the framework treats as unnecessary.

The parser rejects or removes constructs Angular does not accept. A `script` element is not supported in a template. The compiler strips it. The template is not handed to the browser as a document that would execute that script.

## Angular compiler

The compiler checks the parsed template against the component and produces the application's JavaScript. Ahead-of-time compilation, the default since Angular 9, does this during the build. The compiler is where a missing file, a second template source, and an expression the template language does not allow become errors. It is also where whitespace-only gaps between elements are removed by default, so the generated view does not contain a text node for every newline the author used to indent the file.

This stage stays conceptual on purpose. The output is a set of rendering instructions tied to the component. The names of those instructions are a compiler topic, not this one.

## Generated rendering instructions

Instructions are the compiled description of the view. They say which elements to create, which text to place, and which child component belongs in which host. They are not the original string, and they are not yet DOM nodes. The same instructions are produced whether the source string lived in `template` or in a file. That is why the storage choice is not a runtime speed ranking.

## Component instantiation and rendering

At runtime Angular creates an instance of the class for a host that matched the selector. It then runs the instructions to build that instance's view inside the host. Matching the selector, constructing the instance, and rendering the view remain three steps. The template source is not consulted again as a string to paste into the document.

## DOM

The DOM is the browser's tree of nodes. Rendering creates and updates nodes in that tree inside the host. A heading in the template becomes a heading element. A child selector becomes that child's host, and that child's instructions fill it. Whitespace the compiler removed never becomes a text node. Whitespace the browser would have collapsed inside a paragraph has often already been collapsed by Angular, which is a compile-time choice rather than a second pass by the layout engine.

The instance can hold fields and methods. The DOM holds nodes. The template holds neither. It holds the description the compiler turned into instructions.
