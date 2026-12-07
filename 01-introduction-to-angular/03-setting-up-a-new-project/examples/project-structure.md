# Project structure

This is the directory tree of a workspace named `order-desk`, created with the current `ng new` defaults: standalone, routing, CSS, zoneless, strict checks, Vitest, the 2025 file names, and dependencies installed. It was checked on 7 December 2026 against the [file-structure guide](https://angular.dev/reference/configs/file-structure) and the Angular CLI application schematic. It is not a workspace inside this repository. `node_modules/` and `dist/` are described because they appear on disk. They are not source.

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
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── app.ts
│       ├── app.html
│       ├── app.css
│       └── app.spec.ts
├── node_modules/          created by the install, gitignored
└── dist/                  created by ng build, gitignored, absent until then
```

The file-structure guide is the published map of the workspace. The CLI schematic also writes `.prettierrc` and `.vscode/`, which are editor helpers. They are part of a current generation even when a shorter guide page does not name them.

## Workspace root

| Path | Responsibility |
| --- | --- |
| `.editorconfig` | Shared editor settings such as indentation, so the repository does not depend on one person’s editor defaults. |
| `.gitignore` | Tells git to leave out installs and build output. `node_modules/`, `dist/`, and `.angular/cache` are the important entries. |
| `.prettierrc` | The Prettier configuration the generated project uses for formatting. |
| `.vscode/` | Editor recommendations and tasks for Visual Studio Code, which the installation guide recommends. Other editors can ignore the folder. |
| `README.md` | The CLI’s own short instructions for this workspace: how to start, build, and test it. |
| `angular.json` | Which projects exist and how the CLI builds, serves, and tests them. |
| `package.json` | Name, scripts, and the packages npm should install. |
| `package-lock.json` | The exact tree npm installed. Present after an npm install. Other package managers write their own lockfile instead. |
| `tsconfig.json` | Base TypeScript and Angular compiler options, plus references to the app and test configs. |
| `tsconfig.app.json` | TypeScript project for the application. Extends the base. Excludes `*.spec.ts`. |
| `tsconfig.spec.json` | TypeScript project for unit tests. Extends the base. Includes the spec files and the test runner’s types. |
| `public/` | Static files served as-is and copied into the build. The default content is `favicon.ico`. Add images and other assets here rather than importing them through the compiler when they should stay files. |
| `node_modules/` | The installed packages. Created by npm. Not source, not committed. |
| `dist/` | Compiled output of `ng build`. Absent on a fresh checkout. Not committed. |

`package-lock.json` is the npm lockfile. A project created with pnpm, yarn, or Bun has that tool’s lockfile in the same role.

## `src/`

`src/` is the application. Everything the browser eventually shows is compiled from here, plus the static files in `public/`.

| Path | Responsibility |
| --- | --- |
| `index.html` | The host document. With the default prefix its body contains `<app-root></app-root>`. The build inserts the compiled scripts and global styles. The page does not list those files itself. |
| `main.ts` | Application entry. Calls `bootstrapApplication` with the root component and the application config. |
| `styles.css` | Global CSS. Component-scoped rules stay next to their component. The extension matches `--style`, so an SCSS project has `styles.scss` instead. |

## `src/app/`

This directory holds the root component and the application-wide setup. Further features are added here, or in subfolders of it, as the product grows. The CLI’s default generation does not create those feature folders yet.

| Path | Responsibility |
| --- | --- |
| `app.ts` | Root component. The class is named `App`. Its selector is `app-root`. |
| `app.html` | Template for `App`. |
| `app.css` | Styles for `App` only. |
| `app.spec.ts` | Starter unit test for `App`. Omitted with `--skip-tests` or `--minimal`. |
| `app.config.ts` | Standalone application configuration: the providers passed to `bootstrapApplication`. Present because `--standalone` defaults to true. |
| `app.routes.ts` | The route table, initially empty. Present because `--routing` defaults to true. |

`app.config.ts` and `app.routes.ts` are the two files that most clearly mark a current project. A generation with `--standalone=false` writes `app-module.ts` instead of `app.config.ts`. A generation with `--routing=false` omits `app.routes.ts`.

## File names: 2025 and 2016

The default `--file-name-style-guide=2025` drops the type from the file name. The class name does not gain a `Component` suffix.

| Role | 2025, the default | 2016, opt in with `--file-name-style-guide=2016` |
| --- | --- | --- |
| Root component class | `app.ts`, class `App` | `app.component.ts`, class `App` |
| Template | `app.html` | `app.component.html` |
| Styles | `app.css` | `app.component.css` |
| Unit test | `app.spec.ts` | `app.component.spec.ts` |

Older articles that tell you the root file is missing because it is not called `app.component.ts` are describing the 2016 convention. Both are valid generations. A new project uses the left column. The style guide the flag refers to is [angular.dev/style-guide](https://angular.dev/style-guide).

## What is not in the default tree

- No `src/polyfills.ts`. Polyfills are a build option when a project needs them, not a file every new application receives.
- No `src/environments/` directory. Environment-specific build settings live in the configurations of `angular.json`.
- No `projects/` directory. That folder appears when a later application or library is generated into a multi-project workspace. The first application lives at the workspace root, with `"root": ""`.
- No `zone.js` dependency when the zoneless default is left on.
- No `NgModule` file unless `--standalone=false` was passed.

Those absences are the current template, not a failed generation.
