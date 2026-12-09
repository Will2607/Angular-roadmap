# Creating a component with the Angular CLI

This note walks through the commands a developer types when the Angular CLI should write a component. The commands are illustrations. They were not run in this repository, and this repository has no Angular project for them to target.

The CLI command that creates a component is a schematic: a small program that writes and updates files from a template. For components, that schematic is `@schematics/angular:component`. `ng generate component` and `ng g c` both run it. The details below were checked on 9 December 2026 against the [component generation reference](https://angular.dev/cli/generate/component), the [generate command](https://angular.dev/cli/generate), and the component schematic schema in the [Angular CLI repository](https://github.com/angular/angular-cli).

Two facts sit under every example. First, the command must be run inside an Angular workspace, because the schematic reads that workspace to decide the project, the source root, the selector prefix, and any saved defaults. Second, the file names in the output depend on the Angular version and on the workspace configuration. A current workspace uses the 2025 file-name style unless it was created or updated to keep the older style. The trees below describe that current default. A workspace whose `angular.json` sets the component schematic's `type` to `component` will insert `.component` into the file names instead.

## `ng generate component order-summary`

This is the full command. `ng generate` is the CLI entry that runs a schematic. `component` selects the component schematic. `order-summary` is the name argument.

The name does three jobs. It becomes the base of each file name. It becomes the class name, in PascalCase, so `order-summary` becomes `OrderSummary`. It becomes the selector, combined with the project's prefix. A new application typically uses the prefix `app`, so the selector is `app-order-summary`. The [component reference](https://angular.dev/cli/generate/component) uses the same pattern: the name `my-component` produces the selector `app-my-component` when the prefix is `app`.

With the current defaults, and with no extra path, the schematic creates a folder for the component under the application's source root and writes four files:

```text
src/app/order-summary/
├── order-summary.ts
├── order-summary.html
├── order-summary.css
└── order-summary.spec.ts
```

The TypeScript file is the component. The current schematic template, when the defaults are left alone, has this shape. The selector line assumes the project prefix is `app`.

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

`imports: []` is present because new components are standalone. The array is empty until this component's template uses another component, a directive, or a pipe. `templateUrl` and `styleUrl` point at the sibling files, with paths relative to the TypeScript file. The HTML file contains the placeholder text `order-summary works!`. The stylesheet is the place for this component's CSS. The `.spec.ts` file is the unit-test file the schematic adds beside the component.

The class is `OrderSummary`. The current style guide names the class after the region and does not require the word `Component` on the end. Older generated code often used `OrderSummaryComponent`. Both names are valid TypeScript. The name in a new file follows the workspace defaults.

Nothing in this command places the card on a screen. The files exist. A parent still has to import `OrderSummary` and write `<app-order-summary>` in its template.

## `ng g c order-summary`

This is the same schematic with the documented abbreviations. `ng generate` is also `ng g`, as the [generate command](https://angular.dev/cli/generate) shows. The component schematic is also `c`, as the [component reference](https://angular.dev/cli/generate/component) shows in `ng generate c`. Together they become `ng g c`.

The files, the class, the selector, and the defaults are identical to the long form. Teams use the short form in daily work because the two words are typed many times a day. Scripts and teaching notes often keep the long form so a reader who has not learned the aliases can still see the action. Either form is appropriate. Mixing them in one project does not change the output.

## `ng g c orders/order-summary`

The name argument may include a path. `orders/order-summary` tells the schematic two things: the component name is still `order-summary`, and the files belong under `orders`. The schematic creates the component's own folder inside that path.

```text
src/app/orders/order-summary/
├── order-summary.ts
├── order-summary.html
├── order-summary.css
└── order-summary.spec.ts
```

The class is still `OrderSummary`. The selector is still based on the name and the prefix, not on the folder. Putting the component under `orders` does not rename it to `OrdersOrderSummary`. The folder is the feature the component belongs to. The class is the region.

This is the form to use once a project is organized by feature. An order card belongs with the other order files. A later payment receipt would be `ng g c payments/payment-receipt`, and an account card would be `ng g c accounts/account-summary`. The path is a decision about the codebase. It is not extra metadata on the component.

The exact directory is the project's source root plus the path you typed. For the default application that root is `src/app`. Another project in the same workspace uses that project's own source root. The hidden `path` option on the schematic is what the CLI fills in from the workspace; you normally express the location by writing it in the name.

## `ng g c order-summary --inline-template`

`--inline-template` puts the HTML in the TypeScript file and does not create `order-summary.html`. Its default is `false`, so the schematic creates a separate template file unless you pass the flag. The short alias is `-t`.

The metadata then uses `template` instead of `templateUrl`. The current schematic wraps the same placeholder in a paragraph. The stylesheet and the spec file are still created, because this flag only changes where the template lives.

Use it when the view is a few lines and you want to read the class and the markup together. A long template is harder to review inside a string, and most application components in a large product keep the HTML in its own file. The flag is a generation choice. After the files exist, you can still move a template from inline to external, or the other way, by editing the metadata.

## `ng g c order-summary --inline-style`

`--inline-style` puts the CSS in the TypeScript file and does not create `order-summary.css`. Its default is `false`. The short alias is `-s`.

The metadata then uses `styles` instead of `styleUrl`. The HTML file and the spec file are still created. Passing both `--inline-template` and `--inline-style` leaves a single TypeScript file plus the spec file, which matches a small component whose view and rules fit comfortably in one place.

`--inline-style` and `-s` belong to styles. They are easy to confuse with `--skip-tests`, which has no single-letter alias on the component schematic. Reading the flag name is safer than guessing from a letter.

## `ng g c order-summary --skip-tests`

`--skip-tests` tells the schematic not to write `order-summary.spec.ts`. Its default is `false`, so a spec file is part of a normal generation. The component schema does not define a one-letter alias for this option.

The component files are otherwise unchanged. Skipping the spec is reasonable for a throwaway prototype, or when a team generates the component and immediately replaces the generated test with a different test file of its own. In an application that keeps unit tests beside the code, which is what the style guide recommends, leaving the default is the ordinary choice. The flag does not delete a spec that already exists. It only skips creating one during this run.

## `ng g c order-summary --standalone`

`--standalone` asks for a standalone component. Its default is `true`. Passing the flag on a current workspace restates the default. The file still contains `imports: []` and does not contain `standalone: true`, because the schematic writes the standalone form by omitting the older flag.

The explicit opt-out is `--standalone=false`. The schematic then writes `standalone: false` and does not write the `imports` array. That form is for a component that will be declared in an NgModule, which is the older application style. New work leaves the default in place.

You will still see `--standalone` in older tutorials and in scripts that were written when the default was the opposite. On a current CLI the flag is valid and redundant. The meaningful choice is whether to pass `false`.

## `ng g c order-summary --flat`

`--flat` writes the component files directly in the project's source root instead of creating a new folder named after the component. Its default is `false`, which is why the plain command creates `src/app/order-summary/`. The component schema does not define a one-letter alias for this option.

With the flag, the same four files land in `src/app/`:

```text
src/app/
├── order-summary.ts
├── order-summary.html
├── order-summary.css
└── order-summary.spec.ts
```

The schematic's own file layout makes the folder optional. The component-named directory is applied only when `flat` is false. If the name also contains a path, that path remains and only the extra folder is skipped. `ng g c orders/order-summary --flat` writes `order-summary.ts` and its siblings inside `src/app/orders/`, not inside `src/app/orders/order-summary/`.

Flat generation suits a component that is the only file in a folder you already have, or a very small application where an extra directory adds noise. Once a feature holds a template, a stylesheet, a test, and a second component, the dedicated folder is easier to navigate. The style guide's advice to group a component's files and to split a crowded directory points the same way. The default, a folder per component, matches that advice for most features.

## `ng g c order-summary --dry-run`

`--dry-run` belongs to `ng generate`, not to the component schema. Every schematic you run through `ng generate` accepts it. The default is `false`. The alias is `-d`. The [generate command](https://angular.dev/cli/generate) describes it as running through and reporting activity without writing out results. When the run finishes, the CLI reports that the option means no changes were made.

Use it before a generation you want to inspect. The report lists the files the schematic would create and any updates it would make, and the disk stays as it was. That is useful when you are checking a path (`orders/order-summary`), a flag (`--flat`, `--skip-tests`), or a workspace default you do not remember. Add the other flags on the same command. `ng g c orders/order-summary --flat --skip-tests --dry-run` previews that combination and writes nothing.

A dry run is a preview of one command. It does not install packages, and it does not start the application.

## Defaults and explicit flags

The flags in this note fall into two groups.

| Flag | Default | What the explicit flag does |
| --- | --- | --- |
| `--inline-template`, `-t` | `false` | Writes the template into the TypeScript file and skips the HTML file. |
| `--inline-style`, `-s` | `false` | Writes the styles into the TypeScript file and skips the stylesheet. |
| `--skip-tests` | `false` | Skips `order-summary.spec.ts`. No short alias on this schematic. |
| `--standalone` | `true` | Restates the default. `--standalone=false` opts into the NgModule form. |
| `--flat` | `false` | Skips the folder named after the component. |
| `--dry-run`, `-d` | `false` | Reports the actions and writes nothing. This option is on `ng generate`. |

A workspace can override the schematic defaults in `angular.json`. A project created with `ng new --file-name-style-guide=2016`, or an older project whose update kept suffix generation, will pass a `type` of `component` into this schematic. The files then look like `order-summary.component.ts`. The 2016 style also turns off appending that type to the class name, so the class stays `OrderSummary` rather than becoming `OrderSummaryComponent`. Those are workspace settings. They are why two developers can run the same `ng g c order-summary` and receive different file names.

The component schematic has further options, including the stylesheet language (`--style`, default `css`), the selector prefix (`--prefix`), and an explicit selector (`--selector`). They are documented on the component reference. This lesson stays with the options that change whether a component is created, where its files go, and whether the template, styles, and test are separate files.

## What the command does not decide

The schematic decides file names, the initial class, the selector, and the starting metadata. It does not decide whether the component should exist. That decision is the one in the lesson: a region with its own responsibility. Generating a component for every heading produces a tree of files that are harder to read than the template they replaced.

The schematic also does not integrate the component into a standalone parent. The empty `imports` array in the new file is the parent's later work, done in the parent, when the parent is the one rendering this selector.
