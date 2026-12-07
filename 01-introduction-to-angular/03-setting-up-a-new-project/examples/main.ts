/**
 * Educational copy of the entry point a current Angular CLI writes to src/main.ts.
 *
 * This file is not an application. It is not executed, and the modules it imports
 * are not part of this repository. In a project created with `ng new`, this source
 * lives at src/main.ts and the two relative imports resolve to files the CLI
 * generates beside it:
 *
 *   src/app/app.config.ts   the provider list
 *   src/app/app.ts          the root component, class App
 *
 * The browser loads src/index.html. The CLI attaches the compiled bundles to that
 * document. Those bundles start here. The host element in the document is
 * <app-root>, which matches the root component's selector when the prefix is the
 * default, "app".
 *
 * Verified against the standalone main.ts template in the Angular CLI schematic
 * on 7 December 2026. The call below is the default standalone bootstrap.
 * A project generated with --standalone=false boots an NgModule instead.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Create the root component and the application injector described by appConfig.
// appConfig is where the router and the other application-wide providers are registered.
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
