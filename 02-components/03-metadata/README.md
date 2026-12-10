# Component Metadata

Component metadata is the third topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Component anatomy](../01-component-anatomy/README.md) named the parts of a component. [Creating components](../02-creating-components/README.md) showed how those parts are added to a project. This lesson is about the object that configures them: what metadata is, why Angular asks for it in a decorator, and how the compiler uses it.

Selectors, templates, styles, standalone components, imports, providers, encapsulation, and change detection appear here only as entries in that object. Each has its own later topic. This lesson explains why they are configuration, which of them a component must set, and which ones the framework already fills in. The files under `examples/` are independent reading references. They are not an application. Nothing in this lesson was compiled or executed. The repository has no Angular dependencies.

**Verified on 10 December 2026.** Angular 22 is the active major. The latest stable release is 22.3.3, published on 9 December 2026. Defaults were checked against the [`@Component` API](https://angular.dev/api/core/Component), the [advanced component configuration guide](https://angular.dev/guide/components/advanced-configuration), and the [`ChangeDetectionStrategy` API](https://angular.dev/api/core/ChangeDetectionStrategy). The API page identified its build as 22.3.2. The 22.3.3 changelog does not change these metadata defaults.

## What metadata means in software

Metadata is data about data. A shipping label does not replace the goods in the box. It tells a carrier what the box is, where it is going, and how it should be handled. A compiler uses a similar idea when a language lets a programmer attach facts to a declaration: this class is a certain kind of thing, this value must be treated in a certain way. The facts are not the work the class does. They describe the class so that a tool can handle it without guessing.

The useful property of metadata is that a tool can read it without running the program's business logic. A label can be scanned in the warehouse before anyone opens the box. A description written as data, in a fixed shape, can be checked, copied, and acted on by a compiler. A description buried in a sequence of statements has to be executed, and it might execute differently every time.

That is why teams reach for metadata when many objects follow the same kind of contract. The contract is declared once, in a place a tool and a reader both expect. The variations that belong to a single case stay somewhere else.

## What metadata means in Angular

In Angular, metadata is the configuration object passed to a decorator. For a component, that decorator is `@Component`, imported from `@angular/core`. The official description is precise: the decorator marks a class as a component and provides configuration metadata that determines how the component should be processed, instantiated, and used at runtime.

The anatomy lesson called this object the place that records the selector, the template, and the styles. The name for it is metadata. It is not a second class, and it is not the HTML file by itself. It is the object that points at those things and adds the other configuration Angular needs. The [anatomy guide](https://angular.dev/guide/components) uses the same word: the object passed to `@Component` is the component's metadata.

An order card makes the split concrete. The class `OrderSummary` is the TypeScript declaration. The metadata says that this declaration is a component, that a parent may place it with `<order-summary>`, and that its view is a given fragment of HTML. The instance Angular creates later holds the reference and the customer for one order. Three different objects are involved, and only one of them is the metadata.

## Why Angular needs metadata

TypeScript knows how to type a class, construct it, and check its methods. It does not know that a class corresponds to a region of a page, which DOM element should host it, or which HTML is its view. Those facts are outside the language. Angular needs them in a form its compiler can find on every component, in the same place, with the same field names.

Without that contract, the framework would have to invent a convention and hope every class followed it. A method named `render` might be the view, or it might be a business operation. A field named `selector` might be configuration, or it might be the order's status text. Metadata removes the ambiguity by using a dedicated object with a documented shape. The compiler reads `selector` and `template` as configuration because they are properties of that object, defined by the `Component` API.

The need shows up in every professional codebase that has more than one screen. A dashboard composes an account summary, an order list, and a payment receipt. Each region has different markup and the same kind of contract: a host name, a template, styles, and the dependencies that template is allowed to use. Metadata is the contract. The regions differ by the values written into it.

Angular also needs the contract early. The template is compiled into instructions before the page runs. The compiler can do that only if the template is named by metadata it can read in the source. A class that builds HTML inside a method, after it has been constructed, arrives too late for that compilation. Metadata exists so the framework can prepare the view before any instance exists.

## The purpose of TypeScript decorators in Angular

A decorator, in TypeScript, is syntax for attaching behavior or annotations to a class or a class member. The [handbook](https://www.typescriptlang.org/docs/handbook/decorators.html) describes the experimental form as an expression that evaluates to a function, called with information about the declaration. A decorator factory is a function that returns that decorator. The call `@Component({ selector: 'order-summary', template: '...' })` is factory syntax: `Component` is invoked with the metadata object, and the result decorates the class that follows.

That is the general language feature. Angular uses it as the place to hang component metadata, and then its compiler treats the call differently from an ordinary runtime decorator.

The handbook's examples often store metadata with the `reflect-metadata` library and read it back when the program runs. That mechanism records design-time types for decorated members. Angular's component configuration does not depend on that library. The Angular compiler reads the object literal in the source while it compiles the program. [NG1001](https://angular.dev/errors/NG1001) describes the consequence: `@Component` accepts an object literal as its argument because the compiler moves that expression into the generated output for the class. If the argument is a variable, the compiler has nothing in place to move.

So `@Component` looks like a TypeScript decorator factory, and it is one at the level of syntax. The behavior that matters for an application is Angular's static reading of the argument. Learning the handbook tells you what the `@` syntax means in TypeScript. It does not tell you which fields the object may contain, which expressions the Angular compiler can resolve, or what Angular will do with the class. Those rules are Angular's.

A decorator also does not change the TypeScript type of the class. The API warns against describing a component class as the `Component` interface. `OrderSummary` is still `OrderSummary` to the type checker. Angular's recognition of the class is a fact about the compiled program, not a fact that replaces the class's type.

## `@Component` and the metadata object

Keep the four pieces apart. They are easy to fold into the word "component," and they answer different questions.

| Piece | What it is | The question it answers |
| --- | --- | --- |
| TypeScript class | The declaration with fields and methods. | What does one instance know and do? |
| `@Component` | The decorator applied to that class. | Is this class a component? |
| Metadata object | The object literal passed to the decorator. | How should Angular process, instantiate, and use it? |
| Component instance | The object created from the class for one host. | What does this particular card on the screen hold? |

```mermaid
flowchart TB
  decorator["@Component decorator"]
  metadata["Metadata object"]
  classNode["TypeScript class"]
  instance["Component instance"]
  decorator -->|is called with| metadata
  decorator -->|marks| classNode
  metadata -->|configures, for every instance| classNode
  classNode -->|Angular constructs one per host| instance
```

The decorator is the mark. The metadata is the configuration the mark carries. The class is what gets marked. The instance does not exist in the source file. Angular creates it later, once for each host, using the class and the definition it compiled from the metadata.

The [basic example](./examples/basic-metadata.component.ts) is these relationships and almost nothing else. The import makes `Component` available. The call `@Component({ ... })` applies the decorator. The braces are the metadata object. `export class OrderSummary` is the decorated class. No instance is created in the file. A plain class with the same name, in [plain-typescript-class.ts](./examples/plain-typescript-class.ts), has fields and no decorator. TypeScript is satisfied either way. Only the decorated class is a component.

## How a class becomes a component

An ordinary class is a constructor and a prototype. Angular's compiler walks the program looking for classes decorated with `@Component`. When it finds one, and the metadata contains a template source it can compile, it records a component definition for that class. The class is then a component in Angular's model of the application. It can be imported by a parent, matched to a host when it has a selector, instantiated, and rendered.

Skip the decorator and the walk finds nothing. The class in the plain example can represent an order, and application code can construct it, and the compiler will not create a view for it. Adding a file of HTML next to it does not help until metadata names that file. The connection is the object, not the neighborhood of files.

The required piece inside the object is the template source. The current compiler diagnostic, when both `template` and `templateUrl` are missing, reads: `@Component is missing a template. Add either a template or a templateUrl.` A component is a directive with a template. The metadata is where that template is declared. The [anatomy guide](https://angular.dev/guide/components) states the same requirement from the outside: every component has an HTML template.

The other fields configure that component. They do not each have to appear in the object. The basic example sets `selector` and `template` because the card is meant to be placed in HTML and it needs a view. It leaves the rest to defaults. That is a complete component.

## Metadata and class members

Metadata and class members share a file and describe different layers.

Metadata is class-level configuration. There is one selector for `OrderSummary`, one template, one list of imports. Every instance uses that configuration. Editing the metadata changes the definition of the card.

Class members are the instance. `orderReference` and `customerName` on [metadata-vs-class.component.ts](./examples/metadata-vs-class.component.ts) are typed fields. Two cards on a desk are two objects, and each object has its own fields. `releaseForPicking()` is a method on that object. It reads `this.orderReference`. The metadata has no `this`, because it is not an instance.

```mermaid
flowchart LR
  subgraph declarative [One definition]
    meta["Metadata: selector, template, styles"]
  end
  subgraph cardA [Instance for SO-10488]
    fieldsA["Fields and releaseForPicking"]
  end
  subgraph cardB [Instance for SO-10490]
    fieldsB["Fields and releaseForPicking"]
  end
  meta --> cardA
  meta --> cardB
```

The diagram is the reason the order reference is a field and the selector is metadata. Every card is an `order-summary`. Only one of them is SO-10488. Sharing the reference through metadata would freeze every instance to the same order, and it would put a business fact in an object the API does not define for that purpose. The corrected mistakes file keeps the reference on the class.

A method that encodes a company-wide rule, rather than the behavior of this card, is a third place again. The component class is the right home for logic that exists because of this region. A pricing rule used by several features belongs in a shared layer the component can call. Metadata is the wrong home for both. It has no place to put a procedure, and the compiler is not a business-rules engine.

The template in that example is static text. The fields and the method are real class members, and this lesson does not bind them into the view or run them from a click. Binding and events are later topics. The point here is only where each kind of code lives.

## Declarative configuration and imperative logic

Declarative configuration states what is true. Imperative logic states what to do, in order.

`selector: 'order-summary'` states a fact about the component. `template` states what the view is. `imports: []` states which other components this template depends on. A reader can check the facts by looking at the object. The compiler can check them without calling application methods.

`releaseForPicking()` is imperative. It concatenates strings from the current instance and returns them. The steps matter, and they depend on values that exist after construction. That is appropriate for a business operation. It is a poor way to tell Angular which file the template is in, because the answer would appear only after the method ran, and the compiler needs the answer before any instance exists.

The framework asks for the declarative form so that configuration stays data. Data can be validated against the `Component` type. Data can be required to be an object literal. Data can be the same on Tuesday as it was on Monday, for every instance. A block of statements can do anything, including things the compiler cannot see through.

This is also why the metadata is written at the class and not inside the constructor. The constructor runs per instance, imperatively, after Angular has decided to create one. Configuration that must be known in order to create the instance cannot be assigned from inside it.

## Required, optional, and default configuration

The metadata type marks almost every field as optional. Optional in the type means the property may be absent from the object. It does not mean every absence means the same thing. Some absences are filled by a default. One absence is an error. One combination is forbidden.

The template is the required configuration. Supply `template` or `templateUrl`. The API tells you not to supply both, because they are alternative sources for the single view. Omitting both properties produces the diagnostic quoted above.

`selector` is optional in the type. A component that other templates place with an element needs one, because the selector is the match rule, and that use is what the anatomy lesson describes. Omitting the property does not by itself fail the "must have a template" rule. The examples in this lesson set a selector because each of them is a region a parent would write into HTML. They do not set it to satisfy a rule that every metadata object must contain the property.

Styles are optional. A component with a template and no `styles`, `styleUrl`, or `styleUrls` is valid. The basic example is that component.

`standalone` is optional. Since Angular 19, a component is standalone unless the metadata sets `standalone: false`. The anatomy guide states the history in one sentence: before 19.0.0 the default was `false`. Current application code omits the property. Setting it to `false` is the explicit choice for a component that will be declared in an NgModule. `imports` is legal on standalone components. The API says that specifying `imports` on a component declared in an NgModule is a compilation error.

`changeDetection` is optional. Since Angular 22, the default strategy is `OnPush`. The [advanced configuration guide](https://angular.dev/guide/components/advanced-configuration) says so, and the `ChangeDetectionStrategy` API marks `OnPush` as the default. The alternative is `ChangeDetectionStrategy.Eager`. `ChangeDetectionStrategy.Default` still exists and is deprecated. It is equivalent to `Eager` and is due to be removed. Older code that omitted `changeDetection` was on the eager strategy, because that used to be the default. In a current application, omitting it means `OnPush`. This lesson does not explain when the framework checks a view. The fact that belongs here is the default, so that leaving the property out is a choice you can make on purpose.

`encapsulation` is optional. If it is absent, the value comes from the compiler options, which default to `ViewEncapsulation.Emulated`. The API documents a further adjustment: when the policy is `Emulated` and the component has neither `styles` nor `styleUrls`, the policy is switched to `ViewEncapsulation.None`. Under those default compiler options, the basic example meets that condition because it sets neither style field. The extended example sets `styles`, so that condition is not met.

`providers` and `viewProviders` are optional. Omitting them means this component's metadata does not register providers of its own.

`preserveWhitespaces` is another optional field with a default of `false`, unless compiler options override it. It is listed here only as a further example of the same pattern: absence is a defined setting, not an unfinished component. The lesson does not configure it.

Writing a default out by hand is legal. `changeDetection: ChangeDetectionStrategy.OnPush` restates the current default. It can make an unusual choice visible in a file that would otherwise look like the surrounding files. It can also become noise. Prefer omission when the default is the decision, and write the property when the decision differs from the default or when the local convention is to be explicit. Do not treat a tutorial that sets `standalone: true` as evidence that the property is required.

## A first map of the metadata

The fields below are the ones this roadmap will return to. They are grouped by the job the configuration does. The group is a reading aid. It is not a separate object you pass to `@Component`.

**Identification.** `selector` names how a template refers to the component. It is the public name of the region in HTML.

**Presentation.** `template` and `templateUrl` name the view. `styles`, `styleUrl`, and `styleUrls` name the CSS for that view. `encapsulation` names the policy for how those styles apply. One template source. Style fields are optional and may be combined only in the ways the API allows: `template` excludes `templateUrl`, and the style fields are the inline form and the file forms of the same idea.

**Dependencies.** `imports` lists the components, directives, and pipes the template uses, and it can list an NgModule. `providers` and `viewProviders` register injectable dependencies for this component. `standalone` decides whether the component is imported directly or declared in an NgModule, which is what makes `imports` available. These fields do not implement dependency injection. They are the metadata slots that later topics configure.

**Behavior.** `changeDetection` selects the component's change-detection strategy. It is configuration of how Angular will treat the component, which is why it lives in metadata rather than in a method the instance calls to "turn on" a strategy after construction.

| Property | Group | Presence | When the property is omitted |
| --- | --- | --- | --- |
| `template` or `templateUrl` | Presentation | One of the two is required. Not both. | The compiler reports that `@Component` is missing a template. |
| `selector` | Identification | Optional. | No host name is declared. Parents that place the component by an element need one. |
| `styles` | Presentation | Optional. Inline CSS, as a string or a list of strings. | No inline stylesheet is declared. |
| `styleUrl` | Presentation | Optional. One stylesheet file. | No single external stylesheet is named. |
| `styleUrls` | Presentation | Optional. Several stylesheet files. | No list of stylesheets is named. |
| `encapsulation` | Presentation | Optional. | Compiler options, defaulting to `Emulated`, with the API's switch to `None` when there are no `styles` and no `styleUrls`. |
| `standalone` | Dependencies | Optional. | Standalone, since Angular 19. |
| `imports` | Dependencies | Optional. Standalone components only. | No template dependencies are declared. |
| `providers` | Dependencies | Optional. | This metadata registers no providers. |
| `viewProviders` | Dependencies | Optional. | This metadata registers no view providers. |
| `changeDetection` | Behavior | Optional. | `OnPush` since Angular 22. Set `Eager` to choose the other strategy. |

The [extended example](./examples/extended-metadata.component.ts) fills four of these fields for an account card on an operations dashboard: `selector`, `template`, `styles`, and `imports`. The comments in that file say what each field is for and name the defaults that were left alone. It does not configure providers, encapsulation, or change detection, because those defaults are the decision.

## How Angular analyzes and processes metadata

Processing is the path from the source file to a view. [metadata-processing.md](./examples/metadata-processing.md) walks every stage. The shape of the path is short enough to keep beside the idea:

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

The developer writes the class and the metadata object. The Angular compiler, as part of the build, finds `@Component` and analyzes the object. Analysis checks that the argument is a literal and that the template source can be compiled, and it applies the defaults for fields that are absent. The compiler then emits a component definition: the configuration, plus instructions that describe how to build the view from the template. At runtime Angular instantiates the class for a host and runs those instructions to render.

Compile time owns the metadata. The compiler is the reader, and the definition is the result. Runtime owns instances and rendering. It uses the definition. It does not open the original decorator to discover the selector again.

Ahead-of-time compilation is this arrangement as a build. Since Angular 9 it is the default for CLI applications. The [AOT guide](https://angular.dev/tools/cli/aot-compiler) describes the outcome that matters here: the compiler extracts metadata from decorators and produces JavaScript the browser can run, and it includes external templates and styles in that result. The browser is not given the Angular compiler and asked to interpret `@Component` when the user opens the page. A longer account of compiler phases would be a different lesson.

The definition is shared. Instantiation is per host. Rendering follows instantiation and uses the compiled instructions. A method on the class runs when something calls it, not because the metadata named it.

## Static analysis and the restrictions it imposes

Static analysis means the compiler decides from the source, without running the application. Component metadata is under that rule because the definition is produced at compile time.

The first restriction is the shape of the argument. [NG1001](https://angular.dev/errors/NG1001) requires the argument of `@Component` to be an object literal. The same rule covers `@Directive`, `@Pipe`, `@Injectable`, and `@NgModule`. Passing a variable fails even when the variable's value is an object with the right fields. The fix the diagnostic describes is to move the object into the decorator.

The second restriction is the expression language inside that literal. The [metadata errors guide](https://angular.dev/tools/cli/aot-metadata-errors) documents forms the compiler does not accept when it is resolving metadata: unsupported syntax such as `typeof` and computed property names, tagged template strings, destructured variables, and references that are not initialized when the compiler needs the value. Calls are not folded into a value. A function that returns the template string is an appealing shortcut and an unsupported one, because the compiler needs the template text in order to generate the view.

The third restriction is field by field. `template` has to be text the compiler can obtain. `templateUrl` and `styleUrl` have to be paths it can read. `imports` refers to classes and other exported symbols, not to a string that happens to match a class name. The type of each field is the everyday form of this rule. A number is not a selector. A boolean is not a template.

These restrictions are what make the declarative object worth having. The compiler can trust the configuration only if the configuration cannot turn into something else at runtime. Application code remains free to use the full language in methods. The boundary is the metadata object.

## Common mistakes

The commented cases in [common-mistakes.ts](./examples/common-mistakes.ts) match the rules above. They are not compiled here. The reasons are the API and the diagnostics.

**The class has no `@Component`.** It is the plain example again. TypeScript will construct it. Angular will not render it. The decorator is the mark the compiler looks for.

**A metadata property is misspelled.** `selectors` is not `selector`. Because the argument is typed as component metadata, an object literal with an unknown property is an excess property. The compiler does not quietly accept the typo as a selector.

**The property is a plausible invention.** `viewEncapsulation` is not on the API. The field is `encapsulation`, and the value is a `ViewEncapsulation` member rather than a string that resembles the member's name. Guessing the name configures nothing.

**The value has the wrong type.** `selector` and `template` are strings. `10488` and `true` fail that contract, so they cannot identify a host or describe a view.

**Instance state is written into the metadata.** `orderReference` inside the decorator is both an unknown property and a confusion of layers. The reference is instance data. The template string is configuration. The corrected class at the bottom of the file puts each in its place.

**The template is produced by a call.** `template: orderTemplate()` asks the compiler to accept a function call where it needs the template text during analysis. Calls are outside the expressions metadata can fold. Write the string in the object, or use `templateUrl` for a file.

**The object is passed through a variable.** `@Component(orderSummaryMetadata)` is NG1001. The variable can hold the right shape and still be illegal, because the compiler requires the literal at the call.

Two further mistakes are common in reviews and are already implied by the defaults table. Setting `standalone: true` in current code restates the default and often comes from an example written when the default was `false`. Copying `ChangeDetectionStrategy.Default` uses a deprecated name for the eager strategy. Omit `changeDetection` for the current default, or set `Eager` when that strategy is the decision.

## Recommended practices

Write the metadata as an object literal at the decorator. Keep it to configuration the API defines. Put one template source in it. Add a selector when templates will place the component by an element. Add styles when the region has its own CSS. Leave `standalone`, `changeDetection`, and `encapsulation` unset when the documented defaults are what you want.

Keep instance fields and methods on the class, with types. Keep rules that are not about this region out of both the metadata and, when they are shared, out of the component class. The metadata should stay readable as a description of the region: host, view, styles, dependencies, and any policy that differs from the default.

When a compiler error points at the decorator, read it as a metadata problem first. NG1001 means the argument is not a literal. The missing-template diagnostic means neither template source is present. An excess property means the field name is not on the API. Those three cover most of the accidents in this lesson.

Match the surrounding code when a project is explicit about defaults. Consistency inside the file, which is the style guide's rule, beats a local cleanup that makes one component look unlike the rest. New code on a current Angular can rely on the defaults in the table.

## Key takeaways

- Metadata is configuration about a declaration. In Angular, component metadata is the object passed to `@Component`.
- The class, the decorator, the metadata object, and the instance are four different things. The decorator marks the class. The object configures it. Angular creates an instance per host.
- A plain TypeScript class is not a component. The compiler recognizes a component from `@Component` and a template source.
- One of `template` or `templateUrl` is required, and not both. `selector`, styles, `standalone`, `imports`, `providers`, `viewProviders`, `encapsulation`, and `changeDetection` are optional. Omission uses a documented default, not an error.
- Since Angular 19, omitting `standalone` means standalone. Since Angular 22, omitting `changeDetection` means `OnPush`. `Eager` is the explicit alternative. `Default` is a deprecated name for that alternative.
- Metadata is declarative and shared by every instance. Fields and methods are imperative instance logic. Business facts belong on the instance or in another layer, not in the decorator.
- The compiler reads the object literal while it builds the application, produces a component definition and template instructions, and the runtime instantiates and renders from that definition.
- The argument to `@Component` must be an object literal. Inside it, expressions must be ones the compiler can resolve statically. That is NG1001 and the metadata expression rules, not a general TypeScript restriction on classes.

## Examples

The six references are independent. None of them imports another. The `.component.` suffix on the component files is this repository's educational convention.

**[plain-typescript-class.ts](./examples/plain-typescript-class.ts)** is `OrderSummary` with a reference, a customer, and a status, and with no decorator. The class is valid TypeScript. Angular has no metadata to analyze, so the class is not a component.

**[basic-metadata.component.ts](./examples/basic-metadata.component.ts)** adds the import, the `@Component` call, and a metadata object with `selector` and `template`. The class is empty because the example is the configuration. Styles and the defaulted policies are omitted on purpose.

**[extended-metadata.component.ts](./examples/extended-metadata.component.ts)** is an account summary for an operations dashboard. The metadata sets `selector`, an inline `template`, inline `styles`, and an empty `imports` array. Comments name the defaults that were left unset.

**[metadata-vs-class.component.ts](./examples/metadata-vs-class.component.ts)** keeps the selector, styles, and a static template in the metadata, and keeps `orderReference`, `customerName`, and `releaseForPicking()` on the class. The method is instance logic. The template does not bind to it.

**[metadata-processing.md](./examples/metadata-processing.md)** explains the path from source through the compiler, metadata analysis, the generated definition, instantiation, and rendering, and it separates compile-time work from runtime work.

**[common-mistakes.ts](./examples/common-mistakes.ts)** comments out a missing decorator, a misspelled property, an unsupported property, wrong value types, instance data in the metadata, a function call used as the template, and a non-literal argument. The exported `OrderSummary` at the bottom is the corrected form.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path. This lesson covers component metadata only.
- [Anatomy of a component](https://angular.dev/guide/components) — the metadata object, the template requirement, standalone as the default since Angular 19, and composition through `imports`.
- [Components](https://angular.dev/essentials/components) — components as the units an application is built from.
- [Advanced component configuration](https://angular.dev/guide/components/advanced-configuration) — `changeDetection` as metadata, with `OnPush` as the default since Angular 22 and `Eager` as the optional strategy. Consulted 10 December 2026.
- [`@Component`](https://angular.dev/api/core/Component) — the decorator's meaning, the metadata fields, the rule that decorators do not change the class's type, and the defaults for encapsulation, standalone, and templates. Consulted 10 December 2026.
- [`ChangeDetectionStrategy`](https://angular.dev/api/core/ChangeDetectionStrategy) — `OnPush`, `Eager`, and the deprecated `Default` alias of `Eager`.
- [Ahead-of-time compilation](https://angular.dev/tools/cli/aot-compiler) — why a normal build compiles metadata before the browser runs the application, and the fact that AOT has been the default since Angular 9.
- [AOT metadata errors](https://angular.dev/tools/cli/aot-metadata-errors) — expression forms the compiler rejects while resolving metadata, including calls that are not folded and templates whose values are not statically available.
- [NG1001: Argument Not Literal](https://angular.dev/errors/NG1001) — `@Component` and the related decorators accept an object literal, because the compiler moves that argument into the class output.
- [Angular on GitHub](https://github.com/angular/angular) — the framework source. Release 22.3.3, published on 9 December 2026, is the latest stable release consulted. The compiler diagnostic for a missing template was checked against the repository's language-service tests.
- [TypeScript decorators](https://www.typescriptlang.org/docs/handbook/decorators.html) — the language feature: decorator syntax, decorator factories, and reflection metadata. Angular's component compiler is a separate layer on top of that syntax.
