# Creating Components

Creating components is the second topic in the Components section of the [Angular Developer Roadmap](https://roadmap.sh/angular). [Component anatomy](../01-component-anatomy/README.md) described what a component is made of: a class, a template, a selector, and usually styles, joined by `@Component`. This lesson is the next step. It explains how a component is added to an application, how the Angular CLI writes one, how the files are named and placed, and how a parent renders a child once the files exist.

The lesson stays on that act of creation. Selectors, templates, styles, standalone components, and the `imports` array appear only where a new component cannot be written or placed without them. Communication between components, lifecycle hooks, and data binding are left for later topics. The files under `examples/` are independent reading references. They are not an application, and no command in this lesson was executed.

**Verified on 9 December 2026** against the [component generation reference](https://angular.dev/cli/generate/component), the [`ng generate` command](https://angular.dev/cli/generate), the component schematic schema and templates in the [Angular CLI repository](https://github.com/angular/angular-cli), the [style guide](https://angular.dev/style-guide), the [essentials components guide](https://angular.dev/essentials/components), and the [`@Component` API](https://angular.dev/api/core/Component). Angular 22 is the active major. The latest stable framework release consulted for this lesson is 22.3.2, published on 1 December 2026. New components are standalone by default, as they have been since Angular 19.

## What creating a component means

Creating a component means adding one new region to the application and giving that region a definition Angular can instantiate. The definition is a TypeScript class marked with `@Component`, a template for its view, and a selector that names the host element. Until those exist, the region is only an idea in a design or a block of HTML inside some other component. After they exist, any parent that is allowed to use the class can place the region by writing the selector.

The work is complete only when that placement is possible. A file on disk is the definition. The screen changes when a parent's template contains the new element and that parent lists the new class among the components it uses. Teams sometimes stop after the files appear and then wonder why the page is unchanged. The page is unchanged because nothing in the running tree refers to the new class yet.

This is a smaller decision than it first sounds, and a more important one. Smaller, because the mechanical steps are short: a class, a decorator, a template, a name. More important, because each component you add becomes a permanent part of the tree. A good creation is a region a colleague can find six months later and still describe in one sentence. The order card on a warehouse desk is that kind of region. "Everything below the header" is not.

Anatomy already explains why the region has a class, a template, and a selector. Creation starts one step earlier: choosing the region, choosing its name, and choosing the files that will hold it.

## Ways to create a component

There are two ways to add that definition, and they produce the same kind of object.

You can write the files yourself. You create the TypeScript file, import `Component` from `@angular/core`, write the metadata and the class, and add a template and a stylesheet beside it or inside the metadata. This is manual creation. It is how you see every required piece, and it is how a component is added in a repository that does not want a schematic to choose the file names.

You can ask the Angular CLI to write the files. `ng generate component`, or `ng g c`, runs the component schematic. The schematic creates the class, the template, the styles, and a unit-test file from the name you give it, in the folder you give it. This is generation. It is the ordinary path inside an Angular workspace, because the names, the selector prefix, and the project defaults stay consistent without someone retyping them.

```mermaid
flowchart TD
  region[A region needs its own component]
  region --> manual[Write the class, template, and styles]
  region --> cli[Ask the CLI to write those files]
  manual --> parent[Import the class in a parent and write its selector]
  cli --> parent
```

Both paths end at the same place. The parent imports the class and renders the selector. A component created by hand is not a different kind of component from one the CLI generated. The decorator is the same. The difference is who typed the boilerplate, and which naming defaults were applied.

A third situation shows up in real repositories: the component already exists, and the task is to move or rename it. That is maintenance of a component, not creation. The decisions in this lesson still apply, because a rename is a second chance to give the region an accurate name and a feature folder.

## Creating a component manually

The worked example is an order card for a warehouse desk. The files are [order-summary.component.ts](./examples/manual-creation/order-summary.component.ts), [order-summary.component.html](./examples/manual-creation/order-summary.component.html), and [order-summary.component.css](./examples/manual-creation/order-summary.component.css). The steps below are the ones those files record. Each step exists because skipping it leaves something Angular cannot resolve, or leaves a name the next reader cannot trust.

### Choose the responsibility

Before a file is created, name the job in a sentence a colleague would accept. For this card the sentence is: show one sales order's reference, customer, and status. The queue of orders is a different job. The page that arranges the queue, the filters, and the card is a different job again. If the sentence needs "and" between two unrelated regions, it is two components.

The responsibility is what keeps the component from absorbing the rest of the desk over the following months. When someone asks for a change to the card, the change belongs in these files. When someone asks for a change to the queue, it does not. Writing the sentence down, even as the comment at the top of the class, is part of creating the component.

### Choose the name

The class name should be the region, in PascalCase: `OrderSummary`. The selector should be the same words in hyphenated form: `order-summary`. The file base name should be those same words. A person who sees the class can predict the selector, and a person who sees the selector can predict the file.

`OrderSummaryComponent`, `OrderCard`, and `Summary` can all be made to compile. `Summary` fails the colleague test, because the repository will eventually have more than one summary. `OrderCard` is fine if the team actually calls it a card and uses that word everywhere. The failure mode is three names for one region. Pick the business word and keep it.

The CLI will often prefix the selector with the workspace prefix, so a generated card becomes `app-order-summary` when the prefix is `app`. The prefix is a project convention that keeps your elements from colliding with native elements and with other libraries. This lesson's examples omit it so the markup stays short. In an application, follow the prefix the project already uses.

### Create the files

The manual example uses three files because the template and the styles are easier to read on their own, and because that is how most application components are kept. The TypeScript file holds the class and the metadata. The HTML file holds the view. The CSS file holds the rules for that view.

The file names in this folder use the repository's educational convention, `order-summary.component.ts` and its siblings. That convention is explained later in this lesson. It is not what a brand-new CLI project writes. The connection between the files is the metadata, not the extra `.component` segment.

The HTML file is a fragment. It has an `article`, a heading, and two paragraphs. It is not a document with `html` and `body`. The application's document already exists. This fragment is what Angular will render inside the host.

### Import the decorator

The class file starts by importing `Component` from `@angular/core`. The decorator is not a global. Without the import, the `@Component` line is a name the file has never declared, and TypeScript rejects it. The import is also the moment the file becomes Angular code rather than a plain class. Everything that follows uses that one symbol.

### Write the minimum metadata

The decorator's object needs a selector and exactly one template source. This example uses `selector: 'order-summary'` and `templateUrl` pointing at the HTML file. `styleUrl` points at the CSS file. Styles are optional in the narrow sense that a component can render with no rules of its own. Once you have decided the card has a stylesheet, `styleUrl` is how that file is connected.

`templateUrl` and `styleUrl` are paths relative to the component file. `./order-summary.component.html` means the HTML file in the same directory. A path written as if the file lived at the project root will not find it.

One template source is required. The example leaves a second source, `template`, in a comment. Uncommenting it while `templateUrl` is set would give the component two competing definitions of its view. The API treats `template` and `templateUrl` as alternatives.

The example does not set `standalone: true`. On current Angular that flag's default is already the standalone form, so writing it adds noise. The example also does not set `imports`, because this template contains only HTML elements. `imports` becomes necessary when the template uses another component, which is the integration section below.

### Write the class

`export class OrderSummary` is the object Angular instantiates for each host. The class is exported so a parent file can import it. The example class is empty because the view is static: the reference, the customer, and the status are written in the HTML. An empty class is a valid component. The CLI generates an empty class for the same reason. The class is still required. The decorator has to sit on a class, and the instance is what Angular creates when it finds the host.

Behavior that belongs to the card, when the card later has some, belongs in this class. Behavior that belongs to every screen does not. Creation is a good time to leave the class small. Fields and methods can be added when the region actually needs them.

### Connect the template and the styles

The connection is the two paths in the metadata. `templateUrl` is why the `article` in the HTML file is the card's view. `styleUrl` is why the rules in the CSS file apply to that view. The HTML file does not import the CSS file, and the CSS file does not name the component. The decorator is the link.

After these steps the component is defined. It is still not on a page. A parent has to use it. That last step is the same for a hand-written component and a generated one, and it is covered with the dashboard example.

## Creating a component with the Angular CLI

Inside a workspace, generation is the default way to create a component because it applies the project's naming, prefix, and file layout in one step. You describe the component by its name and its options. The schematic writes the files you would otherwise copy from a previous component and then edit.

The schematic is `@schematics/angular:component`. It reads the workspace so it knows which project it is in, where that project's source root is, and which prefix the selector should carry. Running it outside a workspace fails, because those answers live in the project. This repository is a set of lessons, not a workspace, so the commands in [cli-creation.md](./examples/cli-creation.md) are there to be read.

Generation creates the definition. It does not decide that the region deserves a component, and it does not insert the new selector into a standalone parent. Those remain your decisions. The value of the CLI is consistency: the next component looks like the last one, including the test file beside it and the folder the style guide expects.

What the schematic writes is a starting point. The placeholder text `order-summary works!` is the proof that the file was generated. Replacing that placeholder with the region's real template is part of finishing the component, not a later feature.

## The generate command and its shorthand

The full command is:

```text
ng generate component order-summary
```

`ng generate` runs a schematic. `component` chooses the component schematic. `order-summary` is the name. The [component reference](https://angular.dev/cli/generate/component) also shows the schematic's own abbreviation, `ng generate c`. The [generate command](https://angular.dev/cli/generate) shows that `ng generate` itself is `ng g`. The form you will see in a terminal every day is:

```text
ng g c order-summary
```

The long form and the short form run the same schematic with the same defaults. Use the long form when you want the command to be obvious to a new reader. Use the short form when you are working. There is no behavioral difference to memorize.

A path in the name places the component in a feature:

```text
ng g c orders/order-summary
```

The name is still `order-summary`. The directory is `orders`. The class stays `OrderSummary`. This is the command that matches the organization later in the lesson. Each command, and each flag below, is explained on its own in [cli-creation.md](./examples/cli-creation.md).

## Options you will use often

The flags below are the ones that change the shape of a new component. Defaults were read from the component schematic schema on 9 December 2026. A workspace can override them in its configuration, so a flag that looks redundant in a new project may be load-bearing in an older one.

| Option | Alias | Default | Effect when you pass it |
| --- | --- | --- | --- |
| `--inline-template` | `-t` | `false` | Puts the HTML in the TypeScript file. No template file is created. |
| `--inline-style` | `-s` | `false` | Puts the CSS in the TypeScript file. No stylesheet is created. |
| `--skip-tests` | none | `false` | Does not create the `.spec.ts` file. |
| `--standalone` | none | `true` | Restates the current default. `--standalone=false` writes the NgModule-era form. |
| `--flat` | none | `false` | Does not create a folder named after the component. |
| `--dry-run` | `-d` | `false` | Reports what would be written and writes nothing. This flag is on `ng generate`, so every schematic accepts it. |

`--inline-template` and `--inline-style` are generation-time versions of the choice anatomy already describes: a small view can live in the class file, and a larger view is easier in its own file. The defaults favor separate files, which is the right bias for application code. Passing either flag does not change the class name or the selector.

`--skip-tests` leaves out the spec file the schematic would otherwise put next to the class. The style guide wants a component's test beside the component. Skip the file when you are sketching, not as the habit for features the team will keep. The component schema does not give this option a one-letter alias. `-s` is `--inline-style`.

`--standalone` is the flag most likely to be copied from an old example without being needed. Since Angular 19, the schematic's default is a standalone component, and the framework treats a component as standalone unless the metadata says otherwise. The generated class does not contain `standalone: true`. The schematic writes `imports: []` so there is an obvious place to list child components later. You pass `--standalone=false` only when the new component must be declared in an NgModule. That opt-out is what makes the schematic write `standalone: false` and omit `imports`. New application code leaves the default.

`--flat` skips the directory the schematic would name after the component. `ng g c order-summary` creates `src/app/order-summary/`. `ng g c order-summary --flat` writes the files directly in `src/app/`. If the name includes a path, that path stays: `--flat` removes only the extra folder. A dedicated folder is the default because a component is several files, and the style guide groups those files together.

`--dry-run` is the safe way to see a path or a combination of flags. `ng g c orders/order-summary --flat --dry-run` prints the actions and leaves the disk alone. It is not listed in the component schema because it is implemented once, on the generate command, for every schematic.

Other flags exist. `--style` chooses the stylesheet language and defaults to `css`. `--prefix` and `--selector` control the host name. `--type` appends a word such as `component` to the file name. They are documented on the component reference. They are not required to create a component, and several of them overlap later lessons, so this lesson does not walk through them.

## The files the CLI writes

For `ng g c order-summary` in a current workspace, with no flags and no local overrides, the result is a folder of four files under the application's source root:

```text
src/app/order-summary/
├── order-summary.ts
├── order-summary.html
├── order-summary.css
└── order-summary.spec.ts
```

The [component reference](https://angular.dev/cli/generate/component) states the naming rule with its own example: the name `my-component` produces `my-component.ts`, `my-component.html`, and `my-component.css`. The spec file is added because `--skip-tests` defaults to false. The folder is added because `--flat` defaults to false. The source root for the default application is `src/app`.

The TypeScript file is the component. With those defaults the schematic template produces this shape. The selector includes the project prefix; `app` is the usual prefix of a new application.

```ts
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-order-summary',
  styleUrl: './order-summary.css',
  templateUrl: './order-summary.html',
})
export class OrderSummary {}
```

Each line is there for a reason you already saw in the manual steps. The import brings in the decorator. `imports` is empty because the new template does not use another component yet, and it is present because the component is standalone. The selector is the host name. `styleUrl` and `templateUrl` connect the sibling files, and the paths are relative to this file. The class name is the classified form of the name you typed.

The HTML file contains the placeholder `order-summary works!`. Replacing it is the first edit after generation. The CSS file is where this component's rules go. The spec file is the starting point for a unit test of the class. This lesson does not open the spec, because testing is a later concern. Knowing that the file is created, and that `--skip-tests` is how you decline it, is enough at creation time.

Flags remove files from that set. `--inline-template` removes the HTML file and writes a `template` string instead. `--inline-style` removes the CSS file and writes `styles` instead. `--style=none` skips the stylesheet as well. `--skip-tests` removes the spec. `--flat` removes the folder. The class file remains in every one of those cases, because a component is the class.

File names are not a single universal string. They depend on the Angular version and on the workspace. The 2025 file-name style, which is the default for a new project, produces the names above. `ng new` accepts `--file-name-style-guide=2016` for the previous convention, and that choice is stored so later `ng generate` commands keep it. A 2016-style workspace inserts the type into the file name, giving `order-summary.component.ts`, `order-summary.component.html`, `order-summary.component.css`, and `order-summary.component.spec.ts`. The same configuration tells the schematic not to append that type to the class, so the class remains `OrderSummary`. An older codebase may still contain `OrderSummaryComponent`, because that is what the CLI wrote for years. Open one existing component before you generate the next, and follow the names that project already uses.

## Manual creation and CLI generation

The two paths are interchangeable in the result and different in the effort and the safety.

| | Manual creation | CLI generation |
| --- | --- | --- |
| What you type | The class, the decorator, the template, and the styles. | A name, an optional path, and any flags that differ from the defaults. |
| What you practice | Every required piece, in order. | The project's conventions. |
| File names | Whatever you choose. Easy to drift. | The workspace style, the same way for every component. |
| Selector | Whatever you type. | The project prefix plus the name, unless you override it. |
| Test file | Only if you create one. | Created unless you pass `--skip-tests`. |
| Risk | A missing import, a second template source, a path that does not match the file. | Generating a component the design did not need, or generating it in the wrong folder. |
| When it fits | Learning, a lesson, or a file the schematic's defaults would fight. | Daily work inside a workspace. |

A professional project uses the CLI for the great majority of new components. The manual path remains the way you understand what the CLI did, and the way you repair a file the schematic cannot express. Reading a generated file with the manual steps in mind is the useful skill: you should be able to point at the selector, the template path, and the class and say why each is there.

Preview with `--dry-run` when the path or the flags are the interesting part. Generate when the preview matches the feature folder you intended.

## Naming conventions

Angular's current style guide names a component after the region and uses that name everywhere. The class `UserProfile` lives in `user-profile.ts`, with `user-profile.html` and `user-profile.css`, and its test is `user-profile.spec.ts`. Words in file names are separated by hyphens. The selector uses those same hyphens. The guide's recommendation is consistency inside a file and inside a project. The recommendations are not a condition of the framework running.

The CLI follows that guide by default. `ng g c order-summary` produces `OrderSummary` in `order-summary.ts`. This is the 2025 file-name style. Official `ng new` documentation describes it as the concise form, and describes the 2016 style as the form that includes the type in the file name, such as `app.component.ts`.

The traditional names are still everywhere in existing enterprise applications. A file called `order-summary.component.ts` that exports `OrderSummaryComponent` was the CLI's output for a long time, and teams kept the pattern because every file in the repository already used it. That code is valid. Angular does not require the `.component.ts` suffix, and it does not require the class to end in `Component`. The style guide's current example is the shorter form. The reason to keep the longer form in an existing repository is consistency with that repository, which the style guide explicitly prefers when a file would otherwise mix two conventions.

This lesson's examples use the traditional file names: `order-summary.component.ts`, `dashboard.component.ts`, `account-summary.component.ts`. They do that so a reader moving through this repository sees one educational convention from lesson to lesson. The classes use the current style: `OrderSummary`, `Dashboard`, `AccountSummary`. The file suffix on these examples is a teaching choice. It is not a rule you must apply to a new project. In a new project, prefer the names the CLI just generated. In an old project, prefer the names the neighboring files already have.

One more naming rule is easy to miss because the schematic hides it. If you pass `--type=container`, the file becomes `order-summary.container.ts`. The schema's `add-type-to-class-name` option defaults to `true`, so the class would become `OrderSummaryContainer`. The 2016 workspace setting turns that class-name appending off. You rarely need to think about this option, except when a generated class name looks doubled or unexpectedly short. The cause is the combination of `type` and `add-type-to-class-name` in that workspace.

## Organizing components

A component's folder is part of creating it, because the path you give `ng g c` is difficult to change once other files import it. The style guide's rule is to organize by feature area, to keep the component's files together, and to avoid a directory whose only meaning is the type of its contents. A single `components` folder is the layout the guide tells you to avoid.

For the wholesaler in this lesson the feature areas are the nouns the staff use: orders, payments, accounts, products, and dashboards. The order card is created under orders. The account card is created under accounts. The operations desk, which arranges those regions, is created under dashboards. The desk imports the card. The card's folder stays the feature that owns the card.

[component-organization.md](./examples/component-organization.md) draws that tree, states each component's responsibility, and compares it with a flat `components` directory. The short version of the comparison is that both layouts compile, and only the feature layout still answers "where is the payment receipt?" after a year of new screens.

Naming consistency is what makes the tree predictable. `PaymentReceipt`, `payments/payment-receipt/`, and `payment-receipt.ts` are one decision repeated in three forms. A selector prefix, if the project uses one, is a fourth repetition: `app-payment-receipt`. Creating the component is the moment those forms are aligned. Renaming them later touches every parent that imported the file.

## Integrating a standalone component

A new component is unused until a parent renders it. With standalone components, which is the current default, the parent does the wiring. There is no separate registration step elsewhere in the application. The essentials guide describes the same three actions this section walks through.

The example is an operations desk and an account card: [dashboard.component.ts](./examples/component-integration/dashboard.component.ts) and [account-summary.component.ts](./examples/component-integration/account-summary.component.ts). The account card is its own component, with a static template: a heading and two paragraphs, no fields and no inputs. The dashboard's job is to present the morning shift and to include that card. The content is static so the example stays on integration.

**Import the child class.** The dashboard file has a TypeScript import of `AccountSummary` from `./account-summary.component`. The path is relative to the dashboard file. Both files live in the same folder in this lesson, so the path is short. In the feature layout from the previous section the path would reach into `accounts/` instead. The import is an ordinary TypeScript import. It makes the class name available in this file. It does not, by itself, tell Angular that the template may use the component.

**List the class in the parent's `imports`.** The dashboard's `@Component` metadata sets `imports: [AccountSummary]`. This is the Angular-specific step. The array is how a standalone component declares the components that appear in its template. The generated empty `imports: []` is the same array, before any child has been added. Leaving the array empty while the template contains `<account-summary>` is the commented mistake in the dashboard file: the tag is there, and Angular has no component mapped to it.

**Write the child's selector.** The dashboard template contains `<account-summary />`. The selector on `AccountSummary` is `account-summary`. The tag and the selector match, so Angular creates an account-summary view at that point in the dashboard view. The self-closing form is ordinary HTML for an element with no children of its own. `<account-summary></account-summary>` is the same placement.

The order of the steps is the order of failures. If the selector is misspelled, the import and the array do nothing visible. If the class is imported and never listed in `imports`, the tag still has no component. If the class is listed and the template never writes the tag, the card is allowed and never shown. All three are part of integrating the component.

The child does not import the parent. Dependency runs from the composition toward the region it composes. The account card can appear on this dashboard and, later, on an account page, because each of those parents performs the three steps. The card's file does not grow a list of the screens that use it.

These two files are independent of the manual order-summary example. Creating a component does not require using a component you created earlier. Each pair in `examples/` can be read on its own.

## When to create a new component

Create a component when you can point at a region of the interface and give it a responsibility that is stable, nameable, and distinct from the component that contains it.

The region is reused. The order card appears in the queue and again on a search result. One component, placed twice, is the reason the two cards cannot drift apart. Reuse is a strong signal. It is not the only one. A dashboard that appears once is still a component, because it is the node that arranges the page.

The region changes for its own reasons. The payment receipt changes when finance changes the confirmation. The product list changes when the catalog changes the search. Those are different conversations. Putting them in different components means each conversation edits one definition.

The parent template is becoming an inventory of unrelated regions. When the dashboard file starts to contain the queue's markup, the account's markup, and the receipt's markup, the dashboard has taken jobs that are not "arrange the morning shift." Extract each of those regions. The parent's template returns to a short list of selectors.

A team can own the region. In a larger product, orders and payments are often different people's work. A component boundary that matches that ownership keeps the files from becoming a shared document everyone is afraid to edit.

Wait when the fragment has no responsibility of its own. A heading that exists only as part of the order card can stay in the card's template. A wrapper whose only content is one other component, with no layout opinion and no name a colleague uses, adds a file without adding a region. The test is the sentence. If the sentence is "it shows the heading of the card," the heading belongs to the card.

Creating the component is cheap with the CLI, which is why the opposite mistake is common. The cost arrives during review, when a screen is forty components deep and each file holds one paragraph. The next section is about that cost.

## Component size

A component that is too large has more than one responsibility, and the template shows it. An order-detail component that also contains the payment form, the customer's credit notes, the shipment history, and the audit log will change whenever any of those areas change. Every edit requires understanding the whole file. The remedy is the same as creation: give each of those regions its own component, and leave the detail page as the parent that places them. Large is a statement about mixed jobs, not about a line count. A table with a long, regular body can be one component. A short file that implements two features is already too large.

A component that is too small has a name and a file and no decision. Splitting every paragraph, every label, and every button into its own component produces a tree that is harder to read than the template it replaced. The parent becomes a chain of selectors that a reviewer has to open one by one to see a single card. Navigation through the files costs more than the duplication that was avoided, and often nothing was duplicated.

A practical middle is the region a designer would draw a box around and a product manager would name. The order summary is that box. The status label inside it is not, until the label grows its own behavior and is reused outside the card. Start inside the parent. Extract when the sentence for the new component is clear. The style guide's advice to prefer one concept per file, and to accept more than one small class in a file when they are one concept, points the same way. One concept. Not one HTML element.

The CLI will not judge this. It will generate a component of any size you ask for, including a component you then have to fold back into its parent. The judgment stays with the person who chooses the name.

## Mistakes and recommended practices

**The component is generated and never placed.** The files exist under `src/app`, the placeholder text is still in the template, and no parent imports the class. Creation includes the three integration steps, or a deliberate decision that this component is the root of a screen you will route to later. Until one of those is true, the component is unfinished.

**The name describes the style or the type instead of the region.** `BlueCardComponent` and `StuffComponent` compile. They do not tell the next reader when to use them. Name the business region. Align the class, the file, the folder, and the selector with that name.

**The path and the feature disagree.** `ng g c components/payment-receipt` puts a payment in a type folder. `ng g c orders/payment-receipt` puts a payment in the order feature. Generate into the feature that owns the responsibility, even when a dashboard is the first screen to render it.

**The parent writes the selector and forgets `imports`.** This is the standalone-specific failure. The TypeScript import can be present while the metadata array is empty. The dashboard example keeps that mistake in a comment. Both the import and the array are required, and the selector must be the one on the child.

**Two template sources are set.** Copying a generated file and then adding `template` without removing `templateUrl` leaves the component with two views. Keep one.

**The tutorial flag is copied into a current project.** `--standalone` on a current CLI restates the default. `--standalone=false` changes the component into the form that must be declared in an NgModule. Pass `false` only when that is the application you are in.

**Every element becomes a component, or the whole page remains one.** Both ends are discussed above. Extract a region when it has its own sentence. Leave a fragment in its parent when it does not.

**File names are invented beside a generated project.** A workspace on the 2025 style and a new file named `order-summary.component.ts` exporting `OrderSummaryComponent` will be the odd file in every search. Follow the workspace. Use `--dry-run` if you are not sure which style that workspace has.

The practices that avoid those mistakes are the steps of this lesson. Write the responsibility in one sentence. Generate into the feature folder, or create the files there by hand. Keep the class, the selector, and the file name aligned with the project's existing style. Leave standalone at its default. Import the child in the parent that renders it. Replace the placeholder template with the region's real markup. Look at the result and ask whether the component is one region.

## Enterprise use

The same creation steps show up in products that already have hundreds of components. The difference is that the feature folder and the naming convention are already decided, and a new component is expected to join them.

**A wholesale order desk.** The team needs a card for one order inside an existing queue. The responsibility is the card, not the queue. Someone runs `ng g c orders/order-summary` in the workspace, or adds the three files under `orders` by hand if they are matching a local convention. The queue component, which already exists, imports `OrderSummary` and writes the selector once for each order it shows. The card's placeholder is replaced with the reference, the customer, and the status. The queue's template does not gain a copy of that markup.

**A finance change to payments.** The receipt after a payment is a new region with its own reviewers. It is generated under `payments`, as `payment-receipt`, even though the first caller is a screen in the order flow. The payment team can find the component without opening the order desk. The order flow's component imports the receipt at the point where the payment has been accepted. Two features, one integration, the same three steps.

**An account panel reused across roles.** Operations wants a short account card on the morning dashboard. Customer service wants the same card on a case page. The card is created once, under `accounts`. Each parent imports `AccountSummary` and places `<account-summary>` where that role needs it. The card is not copied into the dashboard folder to make the dashboard self-contained. Self-contained dashboards become the large components the previous section warns about.

**A new dashboard for a role.** A supervisor view is mostly arrangement: the order queue, the account card, a list of exceptions. The new component is `operations-dashboard` under `dashboards`. Its template is a short list of selectors. Its `imports` array lists those existing components. Creating the dashboard does not mean creating the regions again. If a region does not exist yet, it is created in its own feature and then imported. The dashboard stays small because creation was applied to the children first.

**A long-lived codebase with older names.** The repository already contains `order-summary.component.ts` and classes that end in `Component`, because it was generated years ago and the update kept suffix generation. A new card in that repository uses the same suffix. A developer who has read the current style guide and individually "modernizes" one new file makes that file the one that breaks the project's consistency. Creation in an enterprise repository starts by reading the neighbor.

Across these cases the review is short. What is the sentence for this component? Do the class, the file, and the folder say that sentence? Which parent imports it? If those three have answers, the component was created rather than merely generated.

## Key takeaways

- Creating a component means giving one region a class, a `@Component` definition, a template, and a selector, then making a parent able to render it.
- You can write those files yourself or run `ng generate component`. `ng g c` is the same schematic. The result is the same kind of component.
- Manual creation is the sequence of responsibility, name, files, decorator import, metadata, class, and the paths that connect the template and the styles.
- On the current CLI, a default generation writes a folder of `order-summary.ts`, `.html`, `.css`, and `.spec.ts`, a class named `OrderSummary`, and a selector that includes the project prefix. Standalone is already the default, so `--standalone` restates it.
- `--inline-template`, `--inline-style`, `--skip-tests`, and `--flat` remove the template file, the stylesheet, the spec, or the folder. `--dry-run` only previews the command. Workspace settings and the Angular version can change the file names, including back to `order-summary.component.ts`.
- The current style guide uses the shorter names. The `.component.ts` suffix and a `Component` class suffix are the traditional convention, still correct, and still what many existing applications generate. Match the repository you are in. The examples in this lesson keep the traditional file names as a teaching convention.
- Place the component in the feature that owns it. Orders, payments, accounts, products, and dashboards are features. A single `components` directory is the layout the style guide tells you to avoid.
- A standalone parent uses a child by importing the class, listing it in `imports`, and writing the child's selector. All three are required.
- Create a component for a region with its own responsibility. Leave a fragment in its parent when it has none. A component that mixes several features is too large. A component that wraps one element and adds no name is too small.

## Examples

The four references are independent of the previous lesson's files. The manual set and the integration set are also independent of each other. The `.component.` piece of the filenames is this repository's educational convention. A project generated with the current CLI would use the 2025 names instead, such as `order-summary.ts`.

**[manual-creation/order-summary.component.ts](./examples/manual-creation/order-summary.component.ts)** is the hand-written class. It imports `Component`, selects `order-summary`, and points `templateUrl` and `styleUrl` at the neighboring files. The class is `OrderSummary`. A commented `template` property is the mistake of setting a second template source. The [HTML fragment](./examples/manual-creation/order-summary.component.html) is a static article: order SO-10488, Northwind Traders, ready to pick. The [stylesheet](./examples/manual-creation/order-summary.component.css) draws the box around that article.

**[cli-creation.md](./examples/cli-creation.md)** explains each illustrated command: the full generate command, `ng g c`, a feature path, `--inline-template`, `--inline-style`, `--skip-tests`, `--standalone`, `--flat`, and `--dry-run`. It records the current defaults and the files each combination would write. None of those commands was run.

**[component-organization.md](./examples/component-organization.md)** places components under orders, payments, accounts, products, and dashboards, and compares that tree with one generic `components` directory.

**[component-integration/dashboard.component.ts](./examples/component-integration/dashboard.component.ts)** imports [account-summary.component.ts](./examples/component-integration/account-summary.component.ts), lists `AccountSummary` in `imports`, and renders `<account-summary />` under a static operations-desk heading. The account card's template is static text. A commented alternative shows the selector without the child in `imports`.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path. This lesson covers creating components only.
- [Anatomy of a component](https://angular.dev/guide/components) — the class, template, and selector that creation has to produce. Component anatomy in this repository walks through them.
- [Components](https://angular.dev/essentials/components) — components as building blocks, and using one component inside another by importing it, listing it, and writing its selector.
- [`ng generate component`](https://angular.dev/cli/generate/component) — the command, the `c` abbreviation, the name argument, and the options for template, styles, tests, standalone, and related flags. Consulted 9 December 2026.
- [`ng generate`](https://angular.dev/cli/generate) — the `ng g` abbreviation, and `--dry-run` (`-d`) as a generate option that reports activity without writing files.
- [Schematics](https://angular.dev/tools/cli/schematics) and the [Angular CLI](https://angular.dev/tools/cli) — how `ng generate` runs a schematic, and how the CLI is the supported way to add structure to a workspace.
- [Angular style guide](https://angular.dev/style-guide) — hyphenated file names, one base name for the TypeScript, template, and styles, tests beside the code, and feature folders instead of type folders such as `components`.
- [`ng new`](https://angular.dev/cli/new) — `--file-name-style-guide` with `2025` (default) and `2016`, which is why generated names differ across workspaces.
- [`@Component`](https://angular.dev/api/core/Component) — the decorator a created class must carry. `template` and `templateUrl` are alternatives. `styleUrl` names a single stylesheet.
- [Angular CLI repository](https://github.com/angular/angular-cli) — the component schematic schema, including the defaults for `inlineTemplate`, `inlineStyle`, `skipTests`, `standalone`, and `flat`, and the file templates those defaults fill in. Consulted 9 December 2026.
- [Angular on GitHub](https://github.com/angular/angular) — the framework source. The 22.3.2 release, published on 1 December 2026, is the latest stable framework release consulted for this lesson.
- [TypeScript documentation](https://www.typescriptlang.org/docs/) — classes, exports, and imports, which are the language tools the manual steps and the parent-child integration use.
