# Configuration files

The JSON in this note shows the parts of a generated Angular workspace that explain setup. It is shortened on purpose. A real `package.json` contains the version strings the CLI wrote on the day of the install, and a real `package-lock.json` contains the whole tree. Those strings are not invented here.

The shapes were taken on 7 December 2026 from the Angular CLI workspace and application templates, and from the published workspace-configuration guide. They illustrate an `order-desk` application created with the defaults: strict on, standalone, routing, CSS, Vitest. They are not files of this repository, and copying them into a folder will not produce a working project.

## `package.json`

Required. npm refuses to install a project that does not have one.

```json
{
  "name": "order-desk",
  "version": "0.0.0",
  "private": true,
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test"
  }
}
```

| Property | Purpose |
| --- | --- |
| `name` | The project name passed to `ng new`. Also the folder name, unless `--directory` said otherwise. |
| `version` | The application’s own package version. The template sets `0.0.0`. It is not the Angular version. |
| `private` | `true` stops npm from publishing this starter to the registry. |
| `scripts.start` | What `npm start` runs: the local development server. |
| `scripts.build` | What `npm run build` runs: the production build, because that is the build target’s default configuration. |
| `scripts.watch` | A development build that rebuilds when files change and does not serve them. |
| `scripts.test` | Unit tests. The template omits this script when the project is generated with `--minimal`. |
| `scripts.ng` | The local `ng` binary, for `npm run ng -- <command>`. |

The same file has a `dependencies` object and a `devDependencies` object. The CLI fills every version. For a default Angular 22 project the names are:

| Kind | Packages |
| --- | --- |
| Dependencies | `@angular/common`, `@angular/compiler`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/router`, `rxjs`, `tslib` |
| Development dependencies | `@angular/cli`, `@angular/compiler-cli`, `@angular/build`, `prettier`, `typescript`, plus the Vitest packages the test-runner step adds |

`zone.js` is a dependency only when the project is generated with `--zoneless=false`. The `@angular/*` packages are written at one Angular version. TypeScript is written inside the range Angular 22 requires, `>=6.0.0 <6.1.0`. Replacing those numbers by hand is how the compiler and the framework stop matching.

When the package manager can be identified, the template also sets `packageManager` to that client and version. npm uses the field to prefer the recorded client.

## `package-lock.json`

Required for a repeatable npm install. npm writes it. It is not written by hand, and this lesson does not show a fake tree.

What it contributes:

- It records the exact package versions that were installed, including dependencies of dependencies, so a later `npm install` on another machine reproduces that tree.
- It is meant to be committed. `node_modules/` is not.
- `name` matches `package.json`. `lockfileVersion` records which npm lockfile format was used. npm 9 and newer write lockfile version 3.
- `packages` maps each installed location to the version, the resolved archive, and an integrity hash.

Deleting the lockfile and reinstalling asks the registry for whatever current versions satisfy `package.json`. That can move a transitive dependency the original author never tested. Editing the lockfile by hand has the same kind of risk. Change dependencies through npm, and let npm rewrite the lock.

A project that used pnpm, yarn, or Bun has that tool’s lockfile instead. Committing both a `package-lock.json` and a `yarn.lock` from two different installs is a mistake. Pick the package manager the project was created with.

## `angular.json`

Required for every CLI command that builds, serves, or tests. The excerpt keeps the properties that explain a first project. A generated file also carries budgets, output hashing, and the full `development` and `production` blocks.

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "newProjectRoot": "projects",
  "projects": {
    "order-desk": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "defaultConfiguration": "production",
          "options": {
            "browser": "src/main.ts",
            "tsConfig": "tsconfig.app.json",
            "assets": [{ "glob": "**/*", "input": "public" }],
            "styles": ["src/styles.css"]
          },
          "configurations": {
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          }
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "defaultConfiguration": "development",
          "configurations": {
            "production": {
              "buildTarget": "order-desk:build:production"
            },
            "development": {
              "buildTarget": "order-desk:build:development"
            }
          }
        }
      }
    }
  }
}
```

The production configuration is omitted from the excerpt so the block stays on setup. In a generated file it is present, and with the default `--strict` it sets bundle budgets and `outputHashing`. Do not paste this excerpt over a generated file.

| Property | Purpose |
| --- | --- |
| `$schema` | Lets the editor validate the file against the CLI’s schema. The path is inside `node_modules`, so it resolves after the install. |
| `version` | The workspace file format. The template writes `1`. |
| `newProjectRoot` | Where a later `ng generate application` or `ng generate library` is placed. Default `projects`. |
| `projects` | One entry per application or library. The first application’s key is the project name. |
| `projectType` | `application` for something that runs in the browser. A library cannot be served on its own. |
| `root` | `""` for the first application, because its files sit at the workspace root. Later projects use a path under `projects/`. |
| `sourceRoot` | `src`, the directory of application source. |
| `prefix` | Prefix for generated selectors. Default `app`. The root selector is this prefix plus `-root`. |
| `architect.build` | What `ng build` does. The builder is `@angular/build:application`. `browser` points at `main.ts`. |
| `architect.build.defaultConfiguration` | `production`. A plain `ng build` is a production build. |
| `architect.build.options.assets` | Copies `public/` into the output as static files. |
| `architect.build.options.styles` | The global stylesheet. |
| `architect.serve` | What `ng serve` does. The builder is `@angular/build:dev-server`. Its default configuration is `development`. |
| `buildTarget` | Which build configuration the server compiles. Development serving points at `order-desk:build:development`. |

`architect.test` is also generated, using `@angular/build:unit-test`, unless tests were skipped. It is left out of the excerpt with the budgets.

`angular.json` is the place a port, an extra global style, or a different output directory is declared. Changing them only in the terminal for one afternoon does not change the project.

## `tsconfig.json`

Required as the base. The application and the tests extend it. With the default `--strict`, the generated compiler options look like this. TypeScript 6 already defaults `strict` to `true`, so the file does not repeat `"strict": true`. Generating with `--strict=false` writes `"strict": false` instead of the four extra checks, and turns template strictness off.

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  },
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.spec.json" }
  ]
}
```

| Property | Purpose |
| --- | --- |
| `compileOnSave` | `false`. The CLI compiles the application. The editor is not asked to emit JavaScript on every save. |
| `noImplicitOverride` and the three flags beside it | Extra strict checks the Angular `--strict` default turns on, beyond TypeScript’s own `strict`. |
| `skipLibCheck` | Do not type-check declaration files inside dependencies. Compile time stays on the application’s own code. |
| `isolatedModules` | Each file must be understandable on its own, which the build pipeline requires. |
| `experimentalDecorators` | Allows the decorators Angular components, directives, and services use. |
| `importHelpers` | Shares small emitted helpers through `tslib` instead of repeating them in every file. |
| `target` | `ES2022`. The language level of the emitted JavaScript. |
| `module` | `preserve`. Leaves module syntax for the bundler to handle. |
| `angularCompilerOptions.strictInjectionParameters` | Injected constructor parameters must be typed so the compiler can see the dependency. |
| `angularCompilerOptions.strictInputAccessModifiers` | A component input that is not publicly visible cannot be bound in a template. |
| `files` | Empty on purpose. This file is a base. The files that are compiled are chosen by the configs that extend it. |
| `references` | Points TypeScript at the application project and the test project. The schematic adds these entries after the base file is written. |

`--strict` also tightens the bundle budgets in `angular.json`. The TypeScript flags and the budgets are one option at generation time.

## `tsconfig.app.json`

Required for `ng build` and `ng serve`. The build target’s `tsConfig` option points here.

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": []
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts"
  ]
}
```

| Property | Purpose |
| --- | --- |
| `extends` | Inherits the base options. For the root application the path is `./tsconfig.json`. |
| `types` | Empty, so the application compile does not pick up test-runner globals. |
| `include` | Application TypeScript under `src/`. |
| `exclude` | Unit tests stay out of the production and development builds. |

## `tsconfig.spec.json`

Required for `ng test`, unless the project was generated with `--skip-tests` or `--minimal`. In those cases the schematic does not write this file.

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "types": [
      "vitest/globals"
    ]
  },
  "include": [
    "src/**/*.d.ts",
    "src/**/*.spec.ts"
  ]
}
```

| Property | Purpose |
| --- | --- |
| `extends` | Same base options as the application, so tests type-check against the same language rules. |
| `types` | `vitest/globals` for the default runner. A project generated with the Karma runner lists `jasmine` here instead. |
| `include` | Declaration files and spec files. The application build excludes those specs. The split is the point of having two configs. |

## Which files are required

| File | Required? |
| --- | --- |
| `package.json` | Yes |
| `package-lock.json` | Yes for npm, if installs are to be repeatable. npm creates it |
| `angular.json` | Yes, for the CLI |
| `tsconfig.json` | Yes |
| `tsconfig.app.json` | Yes |
| `tsconfig.spec.json` | Yes when the project has unit tests, which is the default |
| `src/main.ts`, `src/index.html` | Yes |
| `src/app/app.config.ts` | Yes for the default standalone application |
| `src/app/app.routes.ts` | Yes when routing was left on, which is the default |
| `.gitignore` | Written by default. Required if the project is a git repository, which `ng new` also does by default |
| `.editorconfig`, `.prettierrc`, `.vscode/` | Written by the CLI. The project builds without them |
