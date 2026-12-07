# Setting up a New Project

Setting up a project is the third topic in the Introduction to Angular section of the [Angular Developer Roadmap](https://roadmap.sh/angular). The [history lesson](../01-angular-and-history/README.md) established what Angular is. The [architecture lesson](../02-angular-architecture/README.md) established the roles inside an application. This lesson is about the workshop around those roles: the tools that have to be on the machine, the command that creates a project, and the files that command leaves behind.

It stays on that setup. It does not build the order desk from the previous lesson, and it does not teach components, routing, or the compiler in detail. The files under `examples/` show commands, a directory tree, and short configuration excerpts so the generated project is recognizable. They are reading material. Nothing in this lesson is a project you can install or run.

**Verified on 7 December 2026** against [angular.dev/installation](https://angular.dev/installation), the [version compatibility table](https://angular.dev/reference/versions), the [versioning and releases guide](https://angular.dev/reference/releases), the [file-structure](https://angular.dev/reference/configs/file-structure) and [workspace configuration](https://angular.dev/reference/configs/workspace-config) guides, the [`ng new` reference](https://angular.dev/cli/new), the Angular CLI schematic sources on GitHub, the [Node.js release list](https://nodejs.org/en/about/previous-releases), the [npm lockfile documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), and the [TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html). Where a default or a version range matters, it is taken from one of those sources. Patch numbers that those sources do not publish are not guessed here.

**Status on that date.** Angular 22, released on 3 June 2026, is the actively supported major. Its active window runs to June 2027, and long-term support runs to June 2028. Angular 21 is in long-term support. Versions 2 through 20 are no longer supported. A new project should start on Angular 22 unless an organization has a written reason to stay on the 21 LTS line.

## The tools, and how they relate

Five names show up before a single component exists. They are easy to collapse into “the Angular install.” They are five different things, and a setup problem is usually a mismatch between them.

**Angular** is the framework. In a project it arrives as packages such as `@angular/core`, `@angular/common`, and `@angular/router`. Those packages supply the component model, the injector, the router, and the rest of the platform. They do not, by themselves, create a folder, start a development server, or compile the application.

**TypeScript** is the language the application is written in. A component class, a service, and `main.ts` are TypeScript. The browser does not run TypeScript. A compiler has to produce JavaScript first. Angular also reads TypeScript types while it compiles templates, which is why the TypeScript version and the Angular version are paired. You do not choose them independently.

**Node.js** is a way to run JavaScript on your machine, outside the browser. The Angular compiler, the development server, and the command-line tool are Node programs. The page you eventually open in the browser is still a web page. Node is the workshop, not the product.

**npm** is the package manager that is installed with Node.js. It downloads the Angular packages, the compiler, and the command-line tool into a `node_modules` directory. It records the intended packages in `package.json` and the exact installed tree in `package-lock.json`. Yarn, pnpm, and Bun can do the same job, and the Angular installation guide documents them. This lesson uses npm because it is what Node installs and what the guide shows first.

**Angular CLI** is the official command-line interface, the `ng` command. It exists so a team does not assemble the compiler, the server, the test runner, and the starter files by hand. `ng new` creates a workspace. `ng serve` runs the application while you edit. `ng build` produces the files a server can host. Since Angular 7, the major version of `@angular/core` and the major version of the CLI are aligned. An Angular 22 application expects the Angular 22 CLI.

A useful picture is a print shop. Node.js is the building power. npm is the supplier that delivers the presses and the paper, and keeps the delivery list. TypeScript is the language of the manuscript. Angular is the house style the manuscript has to follow. The CLI is the floor manager: it lays out a new job, runs the press, and knows which settings belong to a draft and which belong to a finished run. Confusing the floor manager with the house style is how people end up installing “Angular” and still having no project.

## Development environment requirements

The [installation guide](https://angular.dev/installation) lists four prerequisites for a local project.

| Requirement | Role | Required? |
| --- | --- | --- |
| Node.js v22.22.3 or newer, inside the ranges in the next section | Runs the CLI, the compiler, and the development server | Yes, to work locally |
| npm, or another package manager the CLI supports | Installs the project’s packages | Yes. npm is installed with Node |
| A terminal | Where `ng` and `npm` commands are typed | Yes |
| A text editor | Where the TypeScript, HTML, and CSS are written. The guide recommends Visual Studio Code | Yes, in practice. The choice of editor is not |
| Angular Language Service | Editor completions, navigation, and diagnostics for templates | Recommended, not required to build |

The same guide offers a browser playground for people who only want to try a snippet. A playground is not a project. It has no `package.json`, no git history, and no build you can deploy. A product, even a first study application, wants a local workspace.

A global install of the CLI is not a prerequisite. The next sections explain why.

## The current stable version, and what it accepts

Angular’s own support table is the document to trust when a tutorial names a version. On 7 December 2026 it says:

| Angular | Support | Released | Active ends | LTS ends |
| --- | --- | --- | --- | --- |
| 22.x | Active | 3 June 2026 | June 2027 | June 2028 |
| 21.x | Long-term support | 19 November 2025 | 3 June 2026 | June 2027 |
| 2 through 20 | Unsupported | | | |

“Angular 22” means the 22 major line, including its later minor and patch releases. This lesson does not pin a patch number the compatibility table does not name. `ng new`, used as the installation guide shows it, creates a project on the current stable CLI.

### Node.js

The compatibility table gives the Node.js ranges Angular 22 is supported on:

| Range | Meaning |
| --- | --- |
| `^22.22.3` | Node 22, from 22.22.3 up to but not including 23.0.0 |
| `^24.15.0` | Node 24, from 24.15.0 up to but not including 25.0.0 |
| `^26.0.0` | Node 26, from 26.0.0 up to but not including 27.0.0 |

The installation guide summarizes the prerequisite as “Node.js v22.22.3 or newer.” Read that sentence together with the table. Newer is not enough when the version falls in a gap. Node 23 and Node 25 are outside the ranges. Node 20 is a valid range for Angular 21 and is not a valid range for Angular 22. Node 27 was still in Alpha on the Node.js release list consulted for this lesson, and it is not in Angular’s table.

On that same Node.js list, the even-numbered lines 22 (Jod), 24 (Krypton), and 26 (Lithium) were LTS releases. Node’s own guidance is that production applications use an Active LTS or Maintenance LTS line. Combined with Angular’s table, a new Angular 22 project belongs on a current 22, 24, or 26 release that meets the minimum above. Check the number you actually have with `node --version` before creating the project. The ranges can move in a later Angular minor; the compatibility page is the one to re-read, not a copied table.

npm does not have a separate Angular compatibility row. It is the client that ships with Node and talks to the registry. Use the npm that belongs to the Node version you just checked. Replacing it with a random global npm is a common way to make installs fail for no framework reason.

### TypeScript

Angular 22 requires TypeScript `>=6.0.0 <6.1.0`. TypeScript 6.0, announced on 23 March 2026, turns `strict` on by default. The CLI installs a matching `typescript` package as a development dependency of the project. A global `tsc` is unnecessary, and a global TypeScript 5 would be the wrong compiler for this major.

The same table pairs Angular 22 with RxJS `^6.5.3` or `^7.4.0`. RxJS is a library Angular uses for some asynchronous APIs. The CLI adds it. Choosing a RxJS version by hand is not part of creating a project.

Angular 21, if you are reading an existing LTS application rather than starting one, accepts Node `^20.19.0`, `^22.12.0`, or `^24.0.0`, and TypeScript `>=5.9.0 <6.0.0`. The Node and TypeScript lines moved with the major. That is why “it worked in the last project” is not a version check.

## What the Angular CLI is, and why it exists

The CLI is a Node program distributed as the npm package `@angular/cli`. Its job is to make the repeated, easy-to-get-wrong parts of an Angular project uniform.

Without it, a new application would need a TypeScript configuration, an HTML host page, a bootstrap file, a bundler configuration, a development server, a test runner, and a dependency list that keeps `@angular/core` and the compiler on the same version. Teams that invent that stack invent five of them. The CLI generates one stack, then keeps operating it: generating files, serving, building, and updating.

The commands used in ordinary setup are few.

| Command | What it does |
| --- | --- |
| `ng new` | Creates a workspace and, by default, the first application |
| `ng serve` | Builds the application and serves it locally, rebuilding when files change. Aliases: `ng s`, `ng dev` |
| `ng build` | Compiles the application into an output directory, `dist/` |
| `ng version` | Prints the CLI version and the versions of the Angular packages it can see |

`ng generate`, `ng test`, and `ng update` matter later. They are the same tool. This lesson only needs the commands that create a project and prove it runs.

`ng new` creates a **workspace**. A workspace is the folder that holds shared configuration and one or more projects. The default workspace contains one application, at the root, with the same name as the folder. That is the right shape for a first project and for the usual repository-per-application layout. A workspace can later hold more applications and libraries under `projects/`. That layout is for a monorepo. It is created by declining the initial application, and it is not the setup this lesson walks through.

## Global and local installation

There are two places the CLI can live, and they answer different questions.

**A global CLI** is installed with `npm install -g @angular/cli`. “Global” means the `ng` command is on the terminal’s path, so it can be typed in any directory. Its purpose is convenience, especially `ng new`, which has to run before a project exists. It is optional. The installation guide’s other path is `npm init @angular@latest <project-name>`, which downloads a current CLI, runs `ng new`, and does not require a prior global install.

**A local CLI** is the `@angular/cli` entry in the project’s `devDependencies`. `ng new` always adds it. When you run `npm start`, npm executes the `ng` binary from that project’s `node_modules`, not whatever `ng` happens to be on the path. That is the CLI whose version matches the application.

The distinction matters as soon as two projects exist. A global Angular 22 CLI can create a project. Inside an Angular 21 LTS checkout, the local CLI is the one that must serve and build. When a global `ng` is on the path and you type it inside a project, it hands the work to the local CLI installed in that project. The workspace warns, by default, when that global CLI is newer than the local one (`cli.warnings.versionMismatch`). The project scripts avoid the question of what is on the path: `npm start` and `npm run build` run the local binary even if no global `ng` exists.

| | Global CLI | Local CLI |
| --- | --- | --- |
| How it is installed | `npm install -g @angular/cli`, optionally | Written into `devDependencies` by `ng new` |
| Command you type | `ng ...` from any directory | `npm start`, `npm run build`, or `npx ng ...` from the project |
| Which version | Whatever was installed globally, until you update it | The major that matches this project |
| Required? | No | Yes. The generated scripts expect it |

Install the global tool when you want `ng new` available everywhere. Do not treat a global upgrade as an upgrade of every application on the machine. Application upgrades go through the project’s own dependencies.

## How a new project is created

From a directory that should *contain* the new folder, either of these starts a project named `order-desk`:

```text
ng new order-desk
```

```text
npm init @angular@latest order-desk
```

The first form uses a global CLI. The second does not. Both end in the same schematic: a workspace folder named `order-desk`, an application of the same name, and an install of its dependencies. The name becomes the directory name and the `name` field in `package.json`. The installation guide uses `my-first-angular-app` for the same step. `order-desk` is used here so the folder is recognizable as the kind of product the architecture lesson described. Creating it is still a separate act from this repository. The commands are illustrated in [`examples/cli-commands.md`](./examples/cli-commands.md) and are not run by this lesson.

The CLI then asks a short set of questions: stylesheet format, server-side rendering, and similar choices. Pressing Enter accepts the default for each question. After the install it reports that packages were installed and git was initialized. That git step is a new repository *inside* `order-desk`. It is not a commit in the folder you launched the command from.

What the defaults produce, on the CLI schematic examined for this lesson:

- A standalone application. `src/app/app.config.ts` is generated. An `NgModule` file is not.
- Routing enabled. `src/app/app.routes.ts` exists, and the application configuration provides the router.
- An application that does not add `zone.js`. The `zoneless` schematic option defaults to true.
- CSS, rather than Sass, Less, or Tailwind.
- Strict type-checking flags and the stricter bundle budgets.
- The 2025 file names: `app.ts`, `app.html`, `app.css`, `app.spec.ts`. The older 2016 names, such as `app.component.ts`, are an explicit option.
- Vitest as the unit-test runner. The schematic marks that choice as temporary: a later CLI will only configure Vitest, and Karma remains available until then.
- A selector prefix of `app`. The root component’s selector is `app-root`, formed as the prefix plus `-root`.
- A git repository and an initial commit.
- Dependencies installed, unless that step is skipped.

Server-side rendering is asked about and defaults to off. A first project leaves it off. Rendering on the server is a later concern than creating the workspace.

Change into the new folder and start it:

```text
cd order-desk
npm start
```

`npm start` runs the local `ng serve`. The installation guide shows the server announcing a local address, `http://localhost:4200/`. That address is the running application. Stopping the terminal stops the server. The source files remain.

## Common creation options

Every option below has a default. Accepting the defaults is a complete, current project. Set an option when the team already knows it needs something else.

| Option | Default | What changing it does |
| --- | --- | --- |
| Project name | The argument you pass | Names the folder, the workspace, and the npm package |
| `--standalone` | `true` | `false` generates the traditional `NgModule` entry (`app-module.ts`) instead of `app.config.ts` |
| `--routing` | `true` | `false` omits `app.routes.ts` and does not register the router |
| `--style` | `css` | `scss`, `sass`, `less`, or `tailwind` for component stylesheets |
| `--ssr` | `false` | Turns on server-side rendering and prerendering support |
| `--zoneless` | `true` | `false` adds `zone.js` and zone-based change detection to the new application |
| `--strict` | `true` | `false` relaxes the extra TypeScript flags and raises the bundle budgets |
| `--file-name-style-guide` | `2025` | `2016` names files `app.component.ts` and similar |
| `--prefix` | `app` | Prefix used on generated selectors. The root selector becomes `<prefix>-root` |
| `--skip-git` | `false` | Skips `git init` and the initial commit |
| `--skip-install` | `false` | Writes the files and leaves `npm install` for later |
| `--skip-tests` | `false` | Omits unit-test files |
| `--minimal` | `false` | A smaller workspace without a test runner, intended for experiments, not production |
| `--package-manager` | The manager that invoked the CLI | `npm`, `yarn`, `pnpm`, or `bun` |
| `--create-application` | `true` | `false` creates an empty workspace for a later monorepo |

`--standalone false` is the traditional application shape from the architecture lesson. It is still a supported generation path. It is not the default, and it is the wrong default to copy from a tutorial written before standalone applications.

The 2016 file names remain available because existing codebases and older articles use them. A new project keeps `2025`. Seeing `app.ts` instead of `app.component.ts` is the current convention, not a missing file.

## The default project structure

A workspace created with the defaults looks like this. `node_modules/` appears only after the install. `dist/` appears only after a build. Generated helper files that the long-form file-structure guide does not list, such as `.prettierrc` and `.vscode/`, are included because the current CLI workspace schematic writes them.

```text
order-desk/
├── .editorconfig
├── .gitignore
├── .prettierrc
├── .vscode/
├── README.md
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── public/
│   └── favicon.ico
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.ts
        ├── app.html
        ├── app.css
        ├── app.spec.ts
        ├── app.config.ts
        └── app.routes.ts
```

[`examples/project-structure.md`](./examples/project-structure.md) walks through each entry. The short version is a split between the workspace and the application.

The workspace root is configuration shared by every project in the folder: dependencies, TypeScript defaults, the CLI’s project map, and git’s ignore list. `src/` is the application people edit: the host page, the bootstrap call, global styles, and the `app/` directory where components live. `public/` holds files that should be copied through as static assets, such as the favicon. `src/app/app.ts` is the root component. Its class is `App`. The 2025 style guide stops putting the word `component` in the file name; the class is still the root of the component tree.

## What the important files are for

The tables here are the map. The excerpts and the property-by-property notes are in [`examples/configuration-files.md`](./examples/configuration-files.md).

### Workspace files

| File | Why it exists |
| --- | --- |
| `package.json` | The project’s identity and its dependency list. npm reads it to know what to install and which scripts `npm start` and `npm run build` mean. |
| `package-lock.json` | The exact dependency tree produced by that install. Committing it makes the next install, on another machine or in CI, reproduce the same tree. |
| `angular.json` | The CLI’s map of the workspace: which projects exist, where their source is, and how to build and serve them. |
| `tsconfig.json` | The base TypeScript and Angular compiler options. The other TypeScript configs extend it. |
| `tsconfig.app.json` | The options used to compile the application. Test files are excluded. |
| `tsconfig.spec.json` | The options used to compile unit tests, including the test runner’s types. |
| `.gitignore` | Tells git which generated files, notably `node_modules/` and `dist/`, do not belong in history. |

`package.json` is required for any npm-based project. `package-lock.json` is required if the team wants repeatable installs; npm writes it, and the project should keep it. `angular.json` is required for the CLI commands. The three TypeScript files are required together: the base holds shared options, and the application and test configs are the projects the compiler actually builds. Deleting one because it “looks like a duplicate” removes either the application build or the tests.

`package.json` from the current schematic sets `"version": "0.0.0"` and `"private": true`. That version is the application’s own package version, not the Angular version. `private` keeps a starter application from being published to the npm registry by mistake. The scripts are:

| Script | Runs | Used for |
| --- | --- | --- |
| `ng` | `ng` | The local CLI, via `npm run ng -- <command>` |
| `start` | `ng serve` | The development server. `npm start` is the short form |
| `build` | `ng build` | A production build |
| `watch` | `ng build --watch --configuration development` | A development build that rebuilds on changes, without the dev server |
| `test` | `ng test` | Unit tests. Omitted if the project was generated with `--minimal` |

Dependencies include the `@angular/*` packages the application imports, `rxjs`, and `tslib`. Development dependencies include `@angular/cli`, `@angular/compiler-cli`, `typescript`, `prettier`, and `@angular/build`. `zone.js` is added only when the project is generated with zoneless turned off. The CLI fills the version numbers. Copying version numbers out of a blog post is how a project leaves the compatibility table.

`angular.json` has a workspace section and a `projects` section. For the first application, `root` is empty because the application *is* the workspace root, `sourceRoot` is `src`, and `prefix` is `app`. Under `architect`, `build` uses the `@angular/build:application` builder and defaults to the `production` configuration. `serve` uses `@angular/build:dev-server` and defaults to the `development` configuration, which points back at the build. That split is why `npm start` stays readable and fast, and `npm run build` produces the optimized output. The file’s `$schema` points at a schema inside `node_modules`. Until dependencies are installed, an editor may say the schema is missing. That message goes away after the install. It is not a broken `angular.json`.

### Application files

| File | Why it exists |
| --- | --- |
| `src/main.ts` | The entry point. It asks Angular to bootstrap the root component with the application configuration. |
| `src/index.html` | The document the browser loads. It contains the host element, `<app-root>` with the default prefix. The CLI inserts the compiled scripts and styles at build time. |
| `src/styles.css` | CSS that applies to the whole application, as opposed to one component’s stylesheet. |
| `src/app/app.config.ts` | Providers for the application injector: error listeners, and the router when routing is on. Generated for standalone applications, which is the default. |
| `src/app/app.routes.ts` | The route table. Generated when routing is on, which is the default. A new project’s table is empty until routes are added. |
| `src/app/app.ts` | The root component class, `App`. |
| `src/app/app.html` | That component’s template. |
| `src/app/app.css` | That component’s styles. |
| `src/app/app.spec.ts` | The starter unit test for `App`. |

`index.html` is easy to over-edit. The file-structure guide is explicit: the CLI adds the JavaScript and CSS while building, so the page does not need hand-written `script` and `link` tags for the bundles. The host element has to match the root component’s selector, or bootstrap has nothing to attach to.

`app.config.ts` is the standalone composition root the architecture lesson described as the application configuration. With the current defaults it provides browser error listeners and the router. `app.routes.ts` exports an empty `Routes` array until the application has pages. Neither file exists in that form when the project is generated with `--standalone=false`. The traditional generation writes `app-module.ts` instead, and bootstrap goes through the module. New projects do not take that path.

`styles.css` is global on purpose. Rules placed there affect the whole document. Rules that belong to one component stay in that component’s stylesheet, which is `app.css` for the root. The comment the CLI writes in `styles.css` says the same thing: global styles, and imports of other style files, belong here.

## The entry point and bootstrapping

`src/main.ts` is where the running application starts. The browser loads `index.html`. The bundles the CLI attached to that page execute `main.ts`. The file the CLI generates for a standalone application is:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

`bootstrapApplication` is the current entry, the one the architecture lesson contrasted with the older `bootstrapModule`. `App` is the root component. `appConfig` is the provider list. If bootstrap fails, the rejection is written to the console instead of disappearing.

The call is small because the decisions live next door. Which services exist is `app.config.ts`. Which component is the root is the class in `app.ts`. Which tag in the HTML receives that component is the selector `app-root`. `main.ts` is the knot that ties those three together. An annotated copy, marked as non-executable, is in [`examples/main.ts`](./examples/main.ts).

A project generated with `--standalone=false` does not use this file unchanged. Its entry bootstraps an `NgModule`. If you open an older application and find `platformBrowser().bootstrapModule`, you are looking at that traditional entry, not at a broken modern one.

## The development server and the build

Development and production are two configurations of one project, already written into `angular.json`.

**The development server** is `npm start`, which runs `ng serve`. It compiles the application using the `development` configuration: optimization off, source maps on. It serves the result at `http://localhost:4200/` and rebuilds when a source file changes. The installation guide’s confirmation line is “Watch mode enabled. Watching for file changes...” The server is a development tool. It is not the program you deploy.

**The build** is `npm run build`, which runs `ng build`. The build target’s default configuration is `production`: bundles are optimized, and the output is written under `dist/`. That output is what a static host or a production server receives. `dist/` is gitignored because it can be recreated from source. Committing it stores a generated snapshot that drifts from the TypeScript the team reviews.

`npm run watch` is the middle path in the generated scripts: a development build that rebuilds on changes and does not start the server. Use it when something else is responsible for serving the files. For day-to-day work on the application itself, `npm start` is the script the installation guide ends on.

Tests use `npm test`, which runs `ng test` and the `test` target. The default runner is Vitest. This lesson does not describe how to write the tests.

## Common environment mistakes

**The Node version is “newer,” but it is not in the range.** Node 23, 25, or an Alpha 27 can be newer than 22.22.3 and still be absent from Angular 22’s table. Node 20 can be a perfectly good install left over from an Angular 21 project and still be too old for Angular 22. Read `node --version` against the three ranges, not against the word “newer.”

**A global CLI is treated as a substitute for the project’s CLI.** Typing `ng` uses whatever binary is on the path. Inside a project that global command delegates to the local install, and a newer global copy warns that the two versions differ. `npm start` does not consult the global install at all. Prefer the project scripts, and read a version-mismatch warning as “the local project did not move” rather than as a failed serve.

**Versions in `package.json` are edited by hand.** The `@angular/*` packages are meant to share one version, and TypeScript has to sit in the published interval. Changing `@angular/core` and leaving `@angular/compiler-cli` behind, or forcing TypeScript 5 into an Angular 22 project, fails in the compiler rather than at `npm install`. Upgrades belong to `ng update`, which this lesson does not walk through. Creation belongs to the versions the CLI wrote.

**`package-lock.json` is deleted, and `node_modules/` is committed.** The lockfile is the reproducible install. `node_modules/` is the install itself, large and machine-specific, and `.gitignore` already excludes it. Swapping those two decisions makes the repository heavier and the next install less predictable. A different package manager than the one that wrote the lockfile produces the same kind of drift.

**The command is run in the parent folder.** `ng new order-desk` creates a child directory. `npm start` works in that child, after `cd order-desk`. Running it in the parent, or in this study repository, fails because there is no `angular.json` there. This repository is documentation. It should not gain a nested Angular workspace.

**`index.html` gains hand-written script tags, or the host tag is renamed.** The build inserts the bundles. The host tag has to stay `app-root` unless the root component’s selector is changed to match. One side changing alone leaves a blank page and a successful compile.

**An old tutorial is used as the file list.** `app.component.ts`, `app.module.ts`, and `src/polyfills.ts` are names from earlier defaults. A current project has `app.ts`, `app.config.ts`, and no polyfills file in `src/` unless you add one. The 2016 names and the `NgModule` entry are still generatable. They are options, not the template you should expect from Enter, Enter, Enter.

**`--skip-install` is forgotten.** The files exist, `node_modules/` does not, and the editor reports that the `angular.json` schema and every Angular import are missing. The repair is the install the flag postponed, from inside the project, with the same package manager.

**A minimal or SSR project is generated by accident.** `--minimal` drops the test setup and is documented as unsuitable for production. `--ssr` adds a server entry the first afternoon does not need. Re-reading the prompt before accepting it is cheaper than deleting the extra files.

## Recommended practices

- Check `node --version` against Angular 22’s published ranges on the day you start. Use an LTS line that sits inside those ranges.
- Create the project with `ng new` or `npm init @angular@latest`, and let the CLI write versions, TypeScript config, and the lockfile.
- Accept the current defaults unless the product already requires a different stylesheet, a traditional `NgModule` application, or no router.
- Run the application with `npm start` and build it with `npm run build`, so the local CLI is the one that runs.
- Commit `package.json` and `package-lock.json`. Do not commit `node_modules/` or `dist/`.
- Keep the `@angular/*` dependencies on a single version. When the time comes to move forward, use the project’s update path rather than editing the numbers.
- Treat `angular.json` as the place serve and build behavior is declared. A port, an output path, or a style entry that is changed only in conversation will not survive the next run.
- Open the generated `README.md` inside the new workspace. It is the CLI’s own short card for that project’s scripts, and it matches the files you actually received.
- When a tutorial disagrees with the generated tree, prefer the tree and [angular.dev](https://angular.dev/installation). The tutorial may be describing the 2016 file names or an `NgModule` bootstrap on purpose, and it may simply be old.

## Key takeaways

- Angular, the CLI, Node.js, npm, and TypeScript are five tools. Node runs the tools, npm installs them, TypeScript is the language, Angular is the framework, and the CLI creates and operates the project.
- On 7 December 2026, Angular 22 is the active major. It supports Node `^22.22.3`, `^24.15.0`, and `^26.0.0`, and TypeScript `>=6.0.0 <6.1.0`. “Newer than 22.22.3” still excludes versions outside those ranges.
- A global CLI is an optional convenience for `ng new`. The CLI inside the project is the one that must match the application, and `npm start` uses it.
- `ng new` creates a workspace with one root application. The current defaults are standalone, routing on, zoneless, CSS, strict checks, Vitest, and the 2025 file names (`app.ts`, not `app.component.ts`).
- `package.json` lists dependencies and scripts. `package-lock.json` pins the install. `angular.json` tells the CLI how to build and serve. The three `tsconfig` files split shared options, the application, and the tests.
- `main.ts` calls `bootstrapApplication` with the root component and `app.config.ts`. `index.html` holds the `app-root` host element. The CLI attaches the compiled bundles.
- `npm start` serves a development build at `http://localhost:4200/` and watches for changes. `npm run build` writes an optimized build to `dist/`.
- The usual setup failures are a Node version outside the table, a global CLI mistaken for the local one, hand-edited Angular versions, and a tutorial’s file names used as a checklist.

## Examples

- [CLI commands](./examples/cli-commands.md) — the install and create commands, with the options that change the generated project. Educational only. They are not run here.
- [Project structure](./examples/project-structure.md) — the default tree and the responsibility of each file, including the 2025 names.
- [Configuration files](./examples/configuration-files.md) — short JSON excerpts for the manifest, the lockfile, the workspace, and the TypeScript configs.
- [main.ts](./examples/main.ts) — the standalone entry point, commented, and not an executable application.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path. This lesson covers setting up a project, not the later CLI topics.
- [Installation](https://angular.dev/installation) — prerequisites, global and non-global creation, and `npm start` on port 4200. Consulted 7 December 2026.
- [Version compatibility](https://angular.dev/reference/versions) — Node.js, TypeScript, and RxJS ranges for Angular 22 and 21.
- [Versioning and releases](https://angular.dev/reference/releases) — active and LTS status, the 3 June 2026 release of Angular 22, and the alignment of framework and CLI majors since Angular 7.
- [Workspace and project file structure](https://angular.dev/reference/configs/file-structure) — `src/`, `public/`, `app.ts`, `app.config.ts`, and `app.routes.ts`.
- [Angular workspace configuration](https://angular.dev/reference/configs/workspace-config) — `angular.json`, the `architect` targets, and the production and development configurations.
- [`ng new`](https://angular.dev/cli/new) — the command that creates a workspace.
- [CLI reference](https://angular.dev/cli) — `new`, `serve`, `build`, and their aliases.
- [Angular CLI schematics](https://github.com/angular/angular-cli) — the `ng-new` and application schemas and the file templates used to confirm defaults and generated contents, read from the `main` branch on 7 December 2026.
- [Node.js releases](https://nodejs.org/en/about/previous-releases) — which Node lines were LTS, EOL, or Alpha on the verification date.
- [package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — why the lockfile exists and why it is committed.
- [TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) — `strict` on by default, which is the compiler Angular 22’s range selects.
- [tsconfig reference](https://www.typescriptlang.org/tsconfig/) — the TypeScript options the generated configs set.
- [Angular on GitHub](https://github.com/angular/angular) — the framework repository. The CLI lives in its companion repository, linked above.
