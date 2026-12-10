# How Angular processes component metadata

This note follows one component from the file a developer writes to the view on the screen. It stays at that height. It does not open the compiler's instruction set, and it does not describe the older compilation pipeline that wrote separate metadata files. The stages match the way a current Angular build treats `@Component`: read the source, analyze the metadata, produce a component definition, then instantiate and render at runtime.

Ahead-of-time compilation is the reason the middle of the diagram happens before the browser runs the page. Since Angular 9, a normal CLI build compiles ahead of time. The [AOT guide](https://angular.dev/tools/cli/aot-compiler) states the practical result: the compiler reads the metadata in decorators such as `@Component` and turns the application into JavaScript the browser can run. The browser does not receive the decorator object and interpret it with a reflection library.

```mermaid
flowchart LR
  source[TypeScript source code]
  compiler[Angular compiler]
  analysis[Metadata analysis]
  definition[Generated component definitions and instructions]
  instance[Component instantiation]
  render[Rendering]
  source --> compiler --> analysis --> definition --> instance --> render
```

## TypeScript source code

The source is the class file. For an order card it contains an import of `Component`, a `@Component({ ... })` decorator, and `export class OrderSummary`. The object written inside the parentheses is the metadata. The class fields, if any, are ordinary TypeScript.

At this stage nothing has rendered. The file is a description. TypeScript can check the object against the `Component` type: a misspelled property or a number where a string is required fails here, in the language, before Angular builds a view. That check is useful and it is not the whole analysis. Angular still has to read the object for its own purposes, because a decorator does not change the TypeScript type of the class. `OrderSummary` remains the class `OrderSummary`. The official API says so directly: decorators do not affect the typing of the decorated classes.

## Angular compiler

The Angular compiler participates in the build. It understands TypeScript that a browser does not run directly, including the template language stored in `template` or in the file named by `templateUrl`.

Compiling ahead of time means this work finishes during the build, which is the default. The people using the application download the result. A development server still compiles as part of serving the application. In both cases the metadata is consumed while the program is compiled, rather than discovered later by walking decorator functions at runtime.

That split is the difference between a general TypeScript decorator and an Angular component decorator. The [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/decorators.html) describes a decorator as a function the runtime calls with the class constructor. `@Component` is written in that syntactic shape: a factory that receives the metadata object. The Angular compiler then takes over. It reads the call in the source and moves the configuration into the generated definition of the class. [NG1001](https://angular.dev/errors/NG1001) exists because of that move. The argument has to be an object literal written at the call, so the compiler can see it.

## Metadata analysis

Analysis is the compiler reading that literal and deciding whether it is usable.

It finds classes marked with `@Component`. It checks that the argument is an object literal. It reads the fields it knows: the selector, the template source, style fields, `imports`, and the optional policies. It resolves expressions only when they fit the restricted subset documented for metadata. A call such as `template: orderTemplate()` is outside that subset. The compiler needs the template text in order to compile the view, and a function call does not give it that text in a supported form. The same static reading rejects metadata that refers to values it cannot resolve. The [metadata errors guide](https://angular.dev/tools/cli/aot-metadata-errors) collects those cases: unsupported expression forms, references that are not initialized, destructured values, tagged templates.

Analysis is also where a missing template is reported. When neither `template` nor `templateUrl` is present, the current language-service tests expect this diagnostic: `@Component is missing a template. Add either a template or a templateUrl.` The API adds the matching restriction the other way: do not supply both. Styles, a selector, `standalone`, and `changeDetection` may be absent. Absence means the documented default, not a failed component. Those defaults are in the lesson table.

External files are part of this stage. When the metadata says `templateUrl` or `styleUrl`, the compiler reads those files while it analyzes the component. Their contents become part of the compiled result. A normal build does not leave the browser to request the HTML file on its own.

## Generated component definitions and instructions

The output of analysis is a component definition attached to the class. The definition records the configuration that survived analysis: how the component is matched, which dependencies the template may use, which policies apply, and the compiled form of the template.

The compiled template is a set of instructions. An instruction, at this level of reading, is a step the runtime already knows how to perform: create an element, set text, place a child component. The developer wrote `<article>` and a heading. The compiler turned that markup into steps. The instance methods on the class are not rewritten into those steps. They remain methods. The definition and the class travel together, so that creating an instance and building its view use one description.

This is why metadata has to be static. The instructions are generated while compiling. A template that would only become a string after a later function call has nothing to compile yet.

## Component instantiation

Instantiation happens when the running application needs the component. A parent view contains a host that matches the selector, or the application starts from a root component. Angular creates an instance of the class with ordinary construction. Two order cards are two instances. They share the definition that came from the metadata. They do not share the instance fields.

The metadata object is not copied onto the instance as properties. `selector` does not appear as `this.selector` unless the class declares that field itself, which it should not. Configuration stays on the definition. State stays on the instance. That is the same split the class file in this lesson draws between the decorator and `orderReference`.

## Rendering

Rendering follows instantiation. The runtime runs the compiled instructions and builds the view inside the host element. Text that was written in the template shows up because the instructions say to create that text. A method such as `releaseForPicking` runs only when application code calls it. Rendering does not call every method on the class, and it does not re-read the original decorator object from the source file. The source was compiled already.

## Compile time and runtime

| | Compile time | Runtime |
| --- | --- | --- |
| What reads the metadata | The Angular compiler, during the build. | The compiled definition, already produced. |
| What it checks | The object literal, the template source, and expressions it must resolve statically. | The host match, instance construction, and the instructions for the view. |
| What it produces | A component definition and compiled template instructions. | An instance per host, and a view inside that host. |
| What belongs there | Selector, template, styles, imports, and the other configuration fields. | Field values and methods that depend on one instance. |

A professional review uses the same line. If a change describes the region — a different host name, a different template file, a dependency the template needs — it belongs in the metadata and it is checked when the application compiles. If a change describes one order, it belongs on the instance or in a layer that loads data, and it shows up when that instance exists. Putting the order reference in the decorator asks the compiler to treat business data as configuration. Putting the selector in a method asks the runtime to invent configuration the compiler already needed.
