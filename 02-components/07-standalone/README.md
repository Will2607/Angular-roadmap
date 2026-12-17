# Standalone Components

A standalone component is the seventh topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Metadata](../03-metadata/README.md) listed `standalone` as an optional flag whose default changed in Angular 19. [Component anatomy](../01-component-anatomy/README.md) established the class, the selector, and the template. This lesson is about what that flag means for compilation scope: why a component used to need an NgModule, what changed from Angular 14 to Angular 19, and how the two styles work in the same application.

The `imports` property appears only where one template needs another component or an existing NgModule. Directives, pipes, dependency injection, and bootstrapping configuration are later topics. They are named only where a sentence would be false without the boundary. [examples.ts](./examples.ts) is a reading reference. It is not an application. Nothing in this lesson was compiled or executed.

**Verified on 17 December 2026.** Angular 22 is the active major. The latest stable release is 22.3.4, published on 16 December 2026. The default and the `imports` rule were checked against the [components guide](https://angular.dev/guide/components), the [`@Component` API](https://angular.dev/api/core/Component), and the [NgModules guide](https://angular.dev/guide/ngmodules/overview). Those pages were built from 22.3.4. The version history was checked against the Angular 15 and 19 announcements, the v19.0.0 release notes, and the Angular 17 CLI change that generated standalone applications by default.

## What a standalone component is

A standalone component is a component that owns the list of pieces its template is allowed to use. Angular compiles that template from the component's own metadata. The component does not have to be listed in an NgModule `declarations` array before another template can use it.

The class, the selector, and the template do not change because of that. `fin-transaction-summary` is still the host. The article inside the template is still the view source. `TransactionSummary` is still the class. Standalone describes how the component joins the compilation scope, not a different kind of view.

The word is easy to over-read. Standalone does not mean the component has no dependencies. It does not mean the component runs without Angular. It does not mean the component cannot use a service, cannot sit beside other components, or must contain the whole screen. It also does not mean the component is forbidden inside an application that still has NgModules. It means the component does not need an NgModule declaration in order to exist and be imported.

## Why Angular introduced them

For most of Angular's life, a component was not available to a template merely because the TypeScript file exported the class. The component had to belong to an NgModule. That module's `declarations` array was the membership list. Its `imports` array pulled in other modules. Its `exports` array decided which of those members other modules were allowed to see. The [architecture lesson](../../01-introduction-to-angular/02-angular-architecture/README.md) introduces NgModules as one of the framework's building blocks. This lesson stays with the compilation-scope problem they solved for components.

That membership list existed so the compiler knew which components, directives, and pipes a template was allowed to match. A selector in a template is just a name until the compilation scope says which class owns it. NgModules were the place that scope was assembled. The cost was indirection. To use a transaction summary inside a payment page, an author often edited the component, then a feature module, then sometimes a shared module, before the template was allowed to mention the selector. The dependency was real, but it was written far from the template that needed it.

Standalone components move that list onto the component that has the template. The component says which other components, and which existing NgModules, its template may use. The compiler no longer needs a surrounding module to establish that one component's scope. NgModules remain available, and the current [NgModules guide](https://angular.dev/guide/ngmodules/overview) still documents them for existing applications. The Angular team recommends standalone components for new code. That recommendation is not a statement that an NgModule application is unsupported or must be rewritten before it can be maintained.

## What problems they solve

The first problem is visibility. In a module-based screen, the reason a template may use `med-appointment-summary` is a `declarations` or `exports` entry in another file. A reviewer reading only the template's component cannot see the dependency. A standalone component writes the dependency on the component that uses it.

The second problem is the extra type. A small component that no other feature shares still needed a module, or it had to be pushed into a module that already had another job. Standalone components can be composed without creating a module whose only purpose is to declare them.

The third problem is partial adoption. A clinic schedule written this year can import an appointment module that has existed for years. A security module can import a new standalone status component. The application does not have to choose one style for every file on the same day.

None of these outcomes is a promise about runtime speed or bundle size. A smaller bundle depends on what the application imports, how routes are split, and how the build is configured. Standalone metadata does not, by itself, make an application faster or smaller. It makes the compilation scope easier to see and easier to adopt one component at a time.

## How the flag evolved

Angular 14 introduced standalone components, directives, and pipes as a developer preview. The new metadata let a component name its template dependencies without being declared in an NgModule. The APIs were explicitly preview APIs, so teams could try them while the surface was still allowed to change.

Angular 15 marked the standalone APIs stable. The Angular 15 announcement says they left developer preview and became part of the stable surface, to be evolved under semantic versioning. From that release on, `standalone: true` was a supported way to write a component. The framework default was still `false`. A component that omitted the property was not standalone, and it still belonged in an NgModule declaration. Authors who wanted the new style wrote `standalone: true` on purpose. The Angular 17 CLI then started generating new applications, and new components, as standalone. The generated files contained `standalone: true` because the framework had not yet changed the default. The CLI was choosing the explicit value. The decorator was not assuming it.

Angular 19 changed the framework default. The v19 release notes state the breaking change: directives, components, and pipes are standalone unless configured otherwise. A component that is still declared in an NgModule must set `standalone: false`. The `ng update` migration for v19 adds that flag to existing NgModule members and can remove a redundant `standalone: true`. The [components guide](https://angular.dev/guide/components) states the history in one sentence: before 19.0.0, `standalone` defaulted to `false`.

`standalone: true` after that change is explicit, not obsolete. It means the same thing the default means. Older code contains it because the default used to be the opposite, and because the CLI wrote it while that was true. Leaving it in place is valid. Deleting it is also valid in current Angular, because omission now means standalone. Treating the explicit `true` as a deprecated API would be a misreading of the release notes.

## The three configurations

The property is a boolean or omitted. The meaning of omission depends on the Angular version that compiles the file.

| Configuration | Meaning | Version | NgModule declaration | Typical use |
| --- | --- | --- | --- | --- |
| `standalone: true` | The component owns its template scope and is imported, not declared | Written from the Angular 14 preview onward. Required in source before Angular 19 if the author wanted this behavior | Must not be declared. An NgModule may import it | An explicit choice, and the form still found throughout codebases created before Angular 19 |
| Property omitted | The framework default | `false` before Angular 19. Standalone from Angular 19 onward | Before 19, the component was declared. From 19, it must not be declared | Current application code that wants the default |
| `standalone: false` | The component is a member of an NgModule | The way to keep a component declarable after the Angular 19 default change. Before that, it matched the default | Required. The component is listed in `declarations` | An existing module-based feature that is not being converted yet |

The framework default and the CLI default are different facts. The framework default is what the compiler assumes when the property is absent. The CLI default is what a generated file contains. From Angular 17, a newly generated component included `standalone: true` even though an omitted property still meant `false`. From Angular 19, the framework itself treats omission as standalone, so a generated component no longer needs the property in order to be standalone. Reading a file without the property tells you the compiler's rule only after you know which Angular version compiles it.

## How a standalone component works

The compiler still needs a scope for every template. For a standalone component, that scope is the component. The template may use the component's own elements and, when `imports` is set, the standalone components in that array and the exported members of any NgModule in that array. The [`@Component` API](https://angular.dev/api/core/Component) describes `imports` as the standalone component's template dependencies. The same page says the property is only available on a standalone component. Setting it on a component declared in an NgModule is a compilation error, reported as NG2010: `imports` is only valid on a component that is standalone.

A standalone component is not added to `declarations`. The compiler diagnostic NG6008 says the component is standalone and cannot be declared in an NgModule, and it asks whether the author meant to import it. Membership and importation are different operations. Declaration says "this NgModule owns this component." Import says "this scope may use this already standalone component, or the exports of this NgModule."

Two components compose by that import. `SubscriptionOverview` lists `SubscriptionStatus` in `imports` and writes `<saas-subscription-status>` in its template. Angular can match the selector because the parent named the child as a template dependency. No module declares either class. The next lesson is the place for the full `imports` rules. Here the array is only the minimum that makes the child legal in the parent template.

A TypeScript `import` is not that array. TypeScript import makes a class name exist in a file so the compiler of TypeScript can type-check it. In [examples.ts](./examples.ts) the classes share a file, so no extra TypeScript import is required between them. The metadata `imports` entry is still required. Without it, the template name has no Angular compilation scope, even though TypeScript can see the class. Exporting a class from a file does not publish it to every template in the application.

```mermaid
flowchart TB
  module["NgModule"]
  declarations["declarations: components this module owns"]
  moduleImports["imports: other NgModules and standalone components"]
  exportsNode["exports: what importers are allowed to use"]
  template["Templates of the declared components"]
  module --> declarations
  module --> moduleImports
  module --> exportsNode
  declarations --> template
  moduleImports --> template
```

In the module style, the template's scope is assembled on the NgModule. `AppointmentSummary` sets `standalone: false`, `AppointmentSummaryModule` declares it, and `exports` publishes it. A consumer does not import the component class into its own `imports` array. It imports the module. The NgModules guide states the rule that makes `standalone: false` necessary in current Angular: a component must be marked `standalone: false` in order to be declared.

```mermaid
flowchart TB
  parent["Standalone parent component"]
  ownImports["imports on that component"]
  child["Another standalone component"]
  existingModule["An existing NgModule"]
  parentTemplate["Parent template"]
  parent --> ownImports
  ownImports --> child
  ownImports --> existingModule
  child --> parentTemplate
  existingModule --> parentTemplate
```

In the standalone style, the parent carries the scope. `ClinicDay` imports `AppointmentSummaryModule` rather than `AppointmentSummary`, because the appointment component is not standalone. The compiler error NG2011 covers the direct attempt: the component appears in `imports` but is not standalone and cannot be imported directly. When the module exports it, the diagnostic tells the author to import the NgModule instead.

## Using both in one application

The two styles meet in both directions.

A standalone component may import an NgModule and then use what that module exports. `ClinicDay` does this with `AppointmentSummaryModule`. The appointment component stays `standalone: false`. The new screen does not rewrite it.

An NgModule may import a standalone component. `SecurityOperationsModule` lists `SecurityStatus` in `imports`. `OperationsConsole` is the declared, non-standalone component, and its template uses `<sec-security-status>`. The standalone component is not declared. The NgModules guide says the module `imports` array accepts other NgModules and standalone components, directives, and pipes. Declared components of that module may then depend on what was imported.

```mermaid
flowchart LR
  standaloneChild["Standalone component"]
  ngModule["NgModule imports"]
  declared["Declared component template"]
  exportedModule["NgModule that exports a non-standalone component"]
  standaloneParent["Standalone component imports"]
  standaloneChild --> ngModule
  ngModule --> declared
  exportedModule --> standaloneParent
```

One direction is a module consuming a standalone component. The other is a standalone component consuming a module. Neither direction requires the rest of the application to change.

## Bootstrapping

An application still needs a starting point. The choice of starting point follows the same distinction.

`bootstrapApplication`, from `@angular/platform-browser`, starts the application from a standalone root component. There is no root NgModule in that call. The [standalone migration guide](https://angular.dev/reference/migrations/standalone) shows the shape: the root component omits `standalone: false`, and `main.ts` calls `bootstrapApplication` with that component class.

The NgModule path starts from a module. `platformBrowser().bootstrapModule` receives the module class. The module lists the root component in `bootstrap` and also in `declarations`. In current Angular that root component sets `standalone: false`. The NgModules guide recommends `bootstrapApplication` for new code and keeps `bootstrapModule` documented for existing applications.

This lesson does not create a `main.ts`, does not call either function, and does not configure providers. The architectural point is only which object is the root. A standalone root is the component. A module root is the NgModule that declares and bootstraps a non-standalone component. Providers, routers, and the rest of application configuration stay outside this topic.

## Benefits and limitations

The benefit that holds up in review is locality. The template dependency is written on the component that has the template, or it is deliberately left on a module that still owns a group of older components. A new feature can be standalone without a module whose only job is to declare one class. An old feature can remain a module and still be used by a new component.

The limitation is that the scope has to be written somewhere. A standalone parent that uses three children lists those three children. Forgetting the list is a template error, not a silent success. A large module that re-exported a familiar set of widgets used to hide that list. Hiding it was convenient and was also why dependencies were hard to trace. Standalone code trades the hidden list for a visible one.

Another limitation is mixed code. A file with `standalone: false` cannot grow an `imports` array, and a standalone component cannot be dropped into `declarations`. Teams that keep both styles need the two rules in the review checklist. That is ordinary compatibility work, not a reason to convert every module before the next feature.

Interoperability does not remove design work. A module that exports too much, or a component that imports a module for a single selector and pulls in a large graph, can still be a poor boundary. Standalone metadata does not judge that boundary.

## Misconceptions

A standalone component can depend on other components. `SubscriptionOverview` depends on `SubscriptionStatus`. The dependency is visible in `imports`.

A standalone component is still an Angular component. It is instantiated by Angular, rendered into a host, and compiled with the application. It is not a custom element that the browser upgrades on its own, and it is not a script that runs outside the framework.

A standalone component can use services. How those services are provided is a dependency-injection topic. The flag does not block them, and this lesson does not configure them.

A standalone component can be composed with other components, as the subscription overview shows. Inputs, outputs, and other communication mechanisms are later topics. Composition of templates does not require them.

A standalone component does not have to own the whole page. The status line is its own component. The overview hosts it. The same split that module-based applications used is still the split.

A standalone component can be imported by an NgModule, and it can import an NgModule. `SecurityOperationsModule` and `ClinicDay` are the two directions.

## Migration without a rewrite

Many enterprise applications contain both styles because they were written across the years when the default changed. A banking portal can keep an account module from an earlier release and add a standalone transaction summary beside it. A clinic system can keep `AppointmentSummary` declared in its module and let `ClinicDay` import that module. A security console can declare its older shell and import a new standalone status component.

That mix is incremental migration. The official standalone migration can convert declarations, remove modules that are no longer needed, and switch the root to `bootstrapApplication`. Those are optional steps with a required order, described in the migration guide. This lesson does not run them. A complete rewrite is not required for the application to keep shipping. Interoperability is what makes the gradual path real: each new component can be standalone, and each old module can stay until there is a reason to convert it.

Whether to convert a given module depends on the product. A regulated screen that is stable, covered by tests, and rarely edited may stay `standalone: false` for a long time. A feature that is about to be split or reused is a better candidate. Team familiarity matters as well. The framework supports both shapes in current Angular. The recommendation for new code is standalone. The requirement for old code is `standalone: false` when it remains in `declarations`, not a deadline to delete every NgModule.

## Where this shows up

A payments screen can publish `TransactionSummary` with an explicit `standalone: true` so a reader sees the choice, even though current Angular would treat omission the same way. An AI operations page can publish `ModelStatus` with the property omitted, which is the modern default. A clinic module can keep `AppointmentSummary` declared and exported for older callers. A SaaS billing page can host `SubscriptionStatus` inside `SubscriptionOverview` without a module. The clinic day view can import the appointment module. The security console can import `SecurityStatus` and declare only the shell that has not moved yet. In each case the Angular question is the same: who owns the template's compilation scope, the component or an NgModule?

## Practices and mistakes

Prefer omission for a new standalone component, unless the local convention is to write `standalone: true` so the choice stays visible next to older files. Do not call that explicit value deprecated. Use `standalone: false` only when the component is declared in an NgModule. Import standalone components. Declare non-standalone components. Export a declared component when another scope must use it.

Do not expect standalone adoption to shrink the bundle or speed up rendering by itself. Review the dependencies that were actually imported.

The commented mistakes in [examples.ts](./examples.ts) match the diagnostics above. Declaring `ModelStatus` fails because omission makes it standalone. Putting `imports` on `AppointmentSummary` fails because that component is not standalone. Importing `AppointmentSummary` into `ClinicDay` fails because a non-standalone component is reached through its exporting module. Reading "standalone" as "no dependencies," or as "incompatible with modules," is a misconception rather than a diagnostic. Omitting `standalone: false` on a component that is about to be declared is the Angular 19 form of the declaration error.

## The examples

**Transaction summary.** [Example 1](./examples.ts) is a settled payment. `standalone: true` is written out. The component is not declared. The selector, the template, and the class are the same three pieces as in the earlier component lessons. The flag only adds the compilation-scope decision.

**Model status.** Example 2 is an operational model, Atlas Forecast, version 4.2. The decorator has a selector and a template and no `standalone` property. On Angular 19 and later, that component is standalone. On Angular 14 through 18, the same text would have been a component that still needed an NgModule declaration.

**Appointment summary.** Example 3 sets `standalone: false`. `AppointmentSummaryModule` declares the component and exports it. Declaration is membership. Export is the public surface. A consumer outside the module can use the selector only because of that export.

**Subscription overview.** Example 4 defines `SubscriptionStatus`, then `SubscriptionOverview` with `imports: [SubscriptionStatus]`. The overview template is the only place the status selector appears. No module declares either component.

**Clinic day.** Example 5 imports `AppointmentSummaryModule` and uses `<med-appointment-summary>`. The standalone screen depends on the module from example 3. It does not depend on the component class as a direct template import.

**Operations console.** Example 6 defines standalone `SecurityStatus`, then `OperationsConsole` with `standalone: false`. `SecurityOperationsModule` imports the status component and declares the console. The console template is the evidence that the imported selector is available to a declared component. The status component is not in `declarations`.

## Takeaways

- A standalone component owns the compilation scope of its template. It is not declared in an NgModule.
- Angular 14 introduced the style as a developer preview. Angular 15 made it stable. Angular 19 made it the default when the property is omitted.
- `standalone: true` remains valid. It is common in older files because the default used to be `false` and the CLI wrote it explicitly. It is not deprecated.
- `standalone: false` is how a current Angular component stays declarable in an NgModule. Existing module-based applications remain supported.
- Template dependencies of a standalone component are listed on that component. A non-standalone component is used by importing the NgModule that exports it. A standalone component is used by an NgModule through that module's `imports` array, not through `declarations`.
- A TypeScript import and the metadata `imports` array answer different questions. One exposes a name to a file. The other builds the template's compilation scope.
- `bootstrapApplication` starts from a standalone root component. `bootstrapModule` starts from an NgModule. New code is steered toward the first. The second remains the way existing module applications start.
- Standalone adoption does not, by itself, guarantee a faster runtime or a smaller bundle.
- Mixed applications are a normal migration state. Convert where it helps. Leave a stable module in place when the cost is not justified.

## References

- [Angular Developer Roadmap](https://roadmap.sh/angular), for the placement of this topic.
- [Anatomy of a component](https://angular.dev/guide/components), for the default since Angular 19 and for composition through `imports`. Built from Angular 22.3.4.
- [`@Component`](https://angular.dev/api/core/Component), for `standalone` and for the rule that `imports` belongs only on a standalone component. Built from Angular 22.3.4.
- [NgModules](https://angular.dev/guide/ngmodules/overview), for declarations, exports, importing standalone components, and `bootstrapModule`. Built from Angular 22.3.4.
- [Standalone migration](https://angular.dev/reference/migrations/standalone), for incremental conversion and for `bootstrapApplication`.
- [Angular v15 announcement](https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8), for stable standalone APIs after the v14 developer preview.
- [Angular v19.0.0](https://github.com/angular/angular/releases/tag/19.0.0), for the breaking change that made components standalone by default.
- [Angular repository](https://github.com/angular/angular), for NG2010, NG2011, and NG6008, and for release 22.3.4.
- [Angular CLI 17.0.0](https://github.com/angular/angular-cli/releases/tag/17.0.0), for generating standalone applications by default while the framework default was still `false`.
