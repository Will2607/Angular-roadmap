# CLI commands

These commands are illustrations of how a current Angular project is created and started. They are here so the command and its effect can be read together. They were not run while writing this lesson, and they should not be run inside the Angular Review repository. `ng new` creates a new workspace directory, installs packages, and initializes a git repository. This repository is documentation and already has its own files.

The defaults below were checked on 7 December 2026 against the installation guide and the `ng new` / application schemas in the Angular CLI repository. A later minor can change a default. The schema and [angular.dev/cli/new](https://angular.dev/cli/new) are the source to re-check.

The examples use `order-desk` as the project name and npm as the package manager. npm is the client installed with Node.js. The CLI also accepts pnpm, yarn, and Bun.

## See the tools you already have

Run these in any directory before creating a project. They print versions. They do not install anything.

```text
node --version
```

Angular 22 is supported on Node `^22.22.3`, `^24.15.0`, or `^26.0.0`. A version newer than 22.22.3 that sits on Node 23, 25, or 27 is outside that list. The installation guide’s phrase “v22.22.3 or newer” has to be read with those ranges.

```text
npm --version
```

This is the npm that belongs to the Node installation above. Angular does not publish a separate npm version range. Use this client to install the project.

## Create a project without a global CLI

This is the installation guide’s path when `ng` is not installed globally. `npm init` downloads the current `@angular` initializer, and that initializer runs `ng new`.

```text
npm init @angular@latest order-desk
```

What it does:

- Creates a directory named `order-desk` in the current directory.
- Generates a workspace and a root application with the CLI defaults.
- Installs dependencies, which writes `node_modules/` and `package-lock.json`.
- Initializes git and creates an initial commit, unless you decline that.

The same guide documents the equivalent for the other package managers: `pnpm create @angular order-desk`, `yarn create @angular order-desk`, and `bun create @angular order-desk`.

## Or install the CLI globally, then create the project

A global install is optional. It puts `ng` on the terminal path so later projects can be created without `npm init`.

```text
npm install -g @angular/cli
```

`-g` means global: the package is installed for the user, not into the current folder. The new project still gets its own local `@angular/cli` in `devDependencies`. Day-to-day commands inside the project should use that local copy.

```text
ng new order-desk
```

`ng new` is the workspace command. `ng n` is the same command’s alias. The name `order-desk` becomes the folder name, the workspace name, and the `name` in `package.json`.

The CLI then prompts for the choices that have a question attached, including the stylesheet and server-side rendering. Pressing Enter accepts the default for that prompt.

## Options worth knowing on the first project

Each flag overrides one default. Omitting it leaves the default in place. The long names are used here on purpose. Short aliases such as `-g` also mean `ng generate` in other commands, and that collision is a bad first experience.

```text
ng new order-desk --skip-git
```

Does not run `git init` and does not create the initial commit. The default is to do both. Skip git when the new folder will be placed inside a repository that already exists. Do not skip it merely to avoid learning git. The generated `.gitignore` is still written either way.

```text
ng new order-desk --style=scss
```

Component stylesheets are Sass (SCSS) instead of plain CSS. The default is `css`. The other accepted values are `sass`, `less`, and `tailwind`.

```text
ng new order-desk --routing=false
```

Does not generate `src/app/app.routes.ts` and does not register the router. The default is routing on. Turn it off only for an application that will never navigate by URL. The architecture of a normal product wants the router.

```text
ng new order-desk --standalone=false
```

Generates the traditional `NgModule` application: `src/app/app-module.ts` instead of `app.config.ts`, and a bootstrap that starts from the module. The default is `true`, a standalone application. Use the default for new work.

```text
ng new order-desk --file-name-style-guide=2016
```

Names the root component files `app.component.ts`, `app.component.html`, `app.component.css`, and `app.component.spec.ts`. The default, `2025`, names them `app.ts`, `app.html`, `app.css`, and `app.spec.ts`. The class is `App` in both conventions. New projects keep 2025. The 2016 flag exists so a team that still matches an older codebase can generate files the same way.

```text
ng new order-desk --ssr
```

Configures server-side rendering and prerendering. The default is off. Leave it off until the application has a reason to render on a server. The prompt during a normal `ng new` asks this question. Enter keeps it off.

```text
ng new order-desk --zoneless=false
```

Adds `zone.js` and generates zone-based change detection. The default is zoneless: `zone.js` is not added. Accept the default. Changing it is a framework-behavior choice, not a setup convenience, and it does not belong in the first project without a specific reason.

```text
ng new order-desk --prefix=desk
```

Generated selectors start with `desk` instead of `app`. The root host element becomes `<desk-root>` rather than `<app-root>`. The default prefix `app` is the right one unless the team already standardizes on another.

```text
ng new order-desk --skip-install
```

Writes the project files and does not install packages. `node_modules/` will be missing until someone runs the install in that directory. Use this when the install has to happen later or on another machine. The matching follow-up, from inside `order-desk`, is `npm install`.

```text
ng new order-desk --skip-tests
```

Omits the `spec.ts` files. The default is to generate them, with Vitest as the runner.

```text
ng new order-desk --minimal
```

A smaller workspace without a test runner. The CLI describes it as suitable for learning experiments, not for production applications. A project you intend to keep should take the normal defaults instead.

Flags can be combined. This is a standalone order desk, with routing, CSS, and no new git repository, installed and ready:

```text
ng new order-desk --skip-git
```

Routing, standalone, CSS, strict checks, and the 2025 names are already the defaults, so they do not need to be repeated.

## Start and build, from inside the new folder

These only make sense after `ng new` has finished, and only in the generated directory.

```text
cd order-desk
npm start
```

`npm start` runs the `start` script, which is `ng serve` from the local CLI. The server compiles the application in the development configuration and watches for file changes. The installation guide shows it listening at `http://localhost:4200/`.

```text
npm run build
```

Runs `ng build`. The build target defaults to the production configuration and writes the result under `dist/`.

```text
npm test
```

Runs `ng test` when the project was generated with tests, which is the default.

`npx ng version`, also from inside the project, prints the local CLI and the Angular packages that project resolved. Use it when a global `ng version` disagrees with what the application contains.

## What these commands do not do

They do not update an existing application. They do not belong in the Angular Review folder. A second `ng new order-desk` in a directory that already contains that folder refuses to overwrite it unless forced, and forcing it is how a workspace gets destroyed. Create the project once, in a directory chosen for that project.
