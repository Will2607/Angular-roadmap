# Angular and History

Angular is the first subject on the [Angular Developer Roadmap](https://roadmap.sh/angular), and history is the right place to begin. The name “Angular” has referred to two different frameworks. Teams still maintain applications written in the older one, search results still mix the two, and a version number that jumps from 2 to 4 looks like a mistake until you know why it happened.

This lesson explains what modern Angular is, why it was created, how it grew out of AngularJS, and what that history means if you are about to learn it. It is a conceptual lesson. It does not set up a project, and it does not teach application architecture.

The facts below were checked against [angular.dev](https://angular.dev/overview), the [versioning and releases guide](https://angular.dev/reference/releases), the [Angular blog](https://blog.angular.dev/), and the AngularJS end-of-support notice. Where a date matters, the source is listed at the end.

**Status in December 2026.** Angular 22, released on 3 June 2026, is the actively supported major version. Angular 21 is in long-term support. AngularJS, the 1.x framework, has had no official support since January 2022.

## What Angular is

Angular is a web framework, maintained by a team at Google and developed in the open, for building applications that stay fast and reliable as the product and the team grow. The official overview describes it as a platform: a framework plus the tools, APIs, and libraries around it. The roadmap describes the same project in practical terms: a platform and framework for building client applications with HTML and TypeScript, delivered as a set of TypeScript libraries that an application imports.

Those two descriptions fit together. Angular is not a programming language. You write the application in TypeScript, describe the views with HTML, and style them with CSS. Angular supplies the application model and the tooling that turns that code into a running product.

A useful picture is a workshop rather than a single tool. A small library might give you one job, such as updating a view when data changes. Angular also gives you a command-line interface, a compiler, routing, forms, internationalization, a security baseline, a documented release schedule, and automated upgrades. A team adopts that whole workshop so that a booking flow, a payments screen, and an internal admin tool are built in the same way.

The framework’s own documentation site, [angular.dev](https://angular.dev/), is the current home of the guides. Older articles and courses often still point at earlier sites or at AngularJS. Checking the site, and the major version it documents, is part of reading anything about Angular.

## Why Angular was created

By the late 2000s, browsers had become application runtimes. Products that used to be multi-page websites were turning into long-lived screens: inboxes, dashboards, booking flows, and admin tools. The usual technique was to select elements in the page and change them from JavaScript whenever something happened. That style is direct, and it is still reasonable for a small page. It becomes fragile once many developers share one product.

The failure mode is easy to recognize in a real system. An airline rebooking screen reads a fare, a seat map, a passenger record, and a payment state. Each of those can change because of a click, a timer, or a response from a server. If every change is a hand-written sequence of DOM updates, two developers can easily leave the screen showing a seat that the server has already sold. The same risk appears in a bank transfer form or in an e-commerce checkout: the page and the data drift apart, and the rules that should have prevented it are scattered across files.

Google hit this class of problem in its own web applications. AngularJS, first released publicly in 2010, was built to change the deal. Instead of describing every DOM update, the developer describes the data and the HTML that should represent it. The framework keeps the two aligned. The same project also introduced dependency injection, so the pieces of an application could be wired together and replaced in tests without reaching into the browser.

Six years later, when the Angular team shipped the rewrite, they described that first version in exactly these terms: AngularJS solved how to develop for an emerging web. The devices, the size of applications, and the performance bar had since moved. The rewrite exists because the original answer was right for its moment and insufficient for the next one.

## Problems Angular solves in web development

The problems below are the ones a framework of this kind is meant to absorb. They show up together in large products, which is why Angular is common in enterprise work and often unnecessary for a single marketing page.

**The screen and the data diverge.** A checkout can show a discount that no longer applies, or a trading screen can show a balance from the previous response. Angular’s job is to make the view a function of application state, and to update that view when the state changes, so teams do not hand-maintain every DOM write.

**Large teams invent incompatible structures.** Ten squads building an e-commerce platform will otherwise pick ten ways to load data, validate a form, and open a route. Angular is opinionated on purpose. Shared conventions cost freedom at the start and repay it when a new developer opens an unfamiliar feature and recognizes the shape.

**Important logic hides inside page manipulation.** Code that can run only by clicking through a browser is expensive to review and risky to change. Angular’s dependency injection and its split between view and application logic exist so that a fare rule or a transfer limit can be tested without rendering a page.

**Security mistakes are easy when HTML is assembled as text.** Banking and account pages are high-value targets for cross-site scripting. Angular treats untrusted values as text by default and provides sanitization and Trusted Types support so that the common injection mistakes are blocked unless a developer deliberately marks a value as trusted.

**The first load and the hundredth screen both have to be fast.** A storefront needs a fast first view and a small download. An agent desktop needs dozens of features that most users never open in one session. From the first stable release of modern Angular, ahead-of-time compilation and lazy loading were part of the answer. Current Angular also supports server-side rendering, static generation, and hydration, so a public page can be sent as HTML and then become interactive.

**Applications outlive the framework version they started on.** A core banking portal may stay in production for a decade. Angular’s time-based releases, support windows, deprecation policy, and `ng update` migrations exist so that “keep the framework current” is a planned task rather than a rewrite.

None of these problems requires Angular specifically. Smaller libraries solve several of them with less structure. Angular’s bet is that, past a certain size of product and team, one integrated platform costs less than assembling and maintaining the pieces yourself.

## The origin and history of AngularJS

AngularJS is the 1.x line. Official docs still use that name for every 1.x release, and they use “Angular” for the framework that began at 2.0.

Miško Hevery began the work that became AngularJS in 2009. Google released it publicly in 2010. The 1.0 release followed in 2012, and for several years it was one of the main ways organizations built single-page applications.

The design rested on a few ideas that were unusual in mainstream JavaScript at the time:

- **Extend HTML instead of treating it as a dumb document.** Directives let a template express behavior. A page could say, in markup, which data it showed and which actions it offered.
- **Keep the model and the view in sync automatically.** Two-way data binding meant a form field and a JavaScript value updated each other. For data-entry systems, that felt like a large reduction in boilerplate.
- **Build the application from injectable parts.** Controllers, services, and directives could ask for their dependencies instead of constructing them. That made the code easier to split and to test.
- **Leave the architectural label loose.** The project described itself as MVW, “model-view-whatever.” The point was the separation of data, presentation, and glue code, not a strict diagram.

Those ideas spread quickly because they matched the software companies were actually building: internal tools, admin consoles, and early customer portals. A team could stand up a multi-screen application in the browser without inventing its own framework.

The same ideas produced the limits that later forced a rewrite.

The binding system worked by checking many watchers on a regular cycle, often called the digest. Small and medium screens were fine. Dense dashboards, especially on mobile CPUs, spent too much time asking “did anything change?” The `$scope` object, which carried data and behavior between a controller and its template, became a second language that newcomers had to learn, and scopes could be nested in ways that were hard to trace. Templates were interpreted in the browser, which limited how much the framework could optimize them ahead of time. And because the interesting APIs lived on AngularJS-specific objects, moving a large 1.x application onto a cleaner model could not be done as a casual upgrade.

AngularJS was a success that defined its own ceiling. It taught the industry that structured browser applications were practical, and its internal model was not the one the Angular team wanted to keep for the next decade.

## The transition from AngularJS to Angular

The successor was announced at ng-conf in January 2014 and reached a stable 2.0.0 on 14 September 2016. The release carried the codename “proprioception-reinforcement.” The announcement, republished on the Google Open Source Blog, is explicit about the nature of the release: a full-platform successor to Angular 1, validated for stability, built for developer productivity, smaller payloads, and performance, with ahead-of-time compilation and lazy loading so applications could ship to browser, desktop, and mobile environments.

It was a rewrite. An AngularJS application does not become an Angular application by changing a version number. Controllers and `$scope` were not carried forward as the application model. The new framework is written in TypeScript, expects applications to be written in TypeScript, and organizes the interface as components. The template syntax is different. The package names are different. Official docs still send AngularJS readers to a separate upgrade guide, which is the documentation equivalent of saying “this is another product.”

The team did not pretend that banks, airlines, and large shops could stop a live 1.x system and replace it in one release. The upgrade libraries let an application run AngularJS and Angular together, so a migration can proceed screen by screen. That path matters historically because it explains why both frameworks coexisted in production for years. It is also why tutorials from that period are easy to misread: a single repository really could contain both.

Naming was part of the repair. Calling both products “Angular” and distinguishing them only by a number had already confused people. The convention that stuck, and that current docs still use, is:

- **AngularJS** means every 1.x release.
- **Angular** means 2.0 and everything after it.

From 2.0.0 onward, Angular also adopted semantic versioning. A major number means incompatible changes to stable APIs. A minor number means backward-compatible features. A patch means bug fixes. That policy was a direct response to the release-candidate period of Angular 2, when the labeling was hard to trust. The promise was that the jump from AngularJS to Angular would be the last change of that kind.

The next surprise was the missing version 3. In December 2016 Igor Minar explained it. The libraries are developed in one repository and published as separate packages, and they are meant to share one version number. The router package had already reached 3.x while the rest of the packages were still on 2.x. Shipping a framework called Angular 3 with a router called 4 would have repeated the confusion they were trying to end. The following major release was therefore Angular 4, published in March 2017, with the packages aligned. It was planned as a backward-compatible evolution of Angular 2, with a deprecation path, not as another rewrite.

That decision is the hinge in the whole history. After Angular 4, a new major version means “scheduled evolution of the same framework.” It does not mean “throw away the application.”

## Main milestones

The timeline keeps only the turns that change what a learner or a maintainer needs to know. Patch releases and most minor releases are omitted on purpose.

| When | What changed, and why it still matters |
| --- | --- |
| 2009–2010 | Miško Hevery starts the project; Google releases AngularJS publicly. Browser applications get a structured alternative to hand-written DOM updates. |
| 2012 | AngularJS 1.0. The framework becomes a stable choice for production single-page applications. |
| January 2014 | Angular 2 is announced at ng-conf as a rewrite. The community learns that 1.x will not be extended forever. |
| 14 September 2016 | Angular 2.0.0 is released and semantic versioning starts. TypeScript, components, ahead-of-time compilation, and lazy loading define the new framework. |
| December 2016 | The team explains that there will be no Angular 3. The router is already on 3.x, so the next major version will be 4 in order to align every package. |
| March 2017 | Angular 4 ships. Later majors stay compatible enough to upgrade, with deprecations and migration tooling instead of rewrites. |
| 2017–2018 | Releases settle onto a predictable schedule, and the framework and the CLI come to share major version numbers. Planning an upgrade becomes possible. |
| February 2020 | Angular 9 makes Ivy the default compiler and renderer. Ivy is the compilation and rendering pipeline the framework still builds on. The Angular team called this generation of changes the largest since 2016. |
| November 2021 | Angular 13 removes the older View Engine pipeline. Libraries had to be on Ivy. |
| 31 December 2021 | The AngularJS long-term support window closes. In January 2022 the project states that support has officially ended. The code remains available; it no longer receives fixes. |
| June 2022 | Angular 14 introduces standalone components, directives, and pipes, opening a simpler way to organize applications than declaring everything through NgModules. |
| May 2023 | Angular 16 adds signals to the public API. Signals are the fine-grained reactivity model highlighted in today’s overview. |
| November 2023 | Angular 17 refreshes the default application style, the documentation moves to angular.dev, and the logo is modernized. Many older screenshots are from the previous era. |
| November 2024 | Angular 19 makes components, directives, and pipes standalone by default. |
| 19 November 2025 | Angular 21 is released. It is the long-term support line as of December 2026. |
| 3 June 2026 | Angular 22 is released and is the active major version. Signal Forms, the asynchronous reactivity APIs, and Angular Aria are stable. The major-release cadence changes from about every 6 months to about every 12 months. |

Two support facts follow from the current policy, not from memory of older releases. A major version is supported for about 24 months: 12 months of active updates, then 12 months of long-term support limited to critical fixes and security patches. Versions 2 through 20 are no longer supported. Until Angular 22, majors arrived about every six months, with a shorter active window. The yearly cadence is new, and the support table on angular.dev is the document to trust if these dates move.

## AngularJS and modern Angular

People treat the two names as a version gap. They are better understood as two frameworks that share an ancestor and a migration path.

Think of a bank branch. AngularJS is the original branch system: it computerized the work, staff learned it, and customers depend on it. Modern Angular is a new core system designed after mobile banking, higher traffic, and stricter security expectations. You can run them side by side during a cutover. You cannot get the new system by patching the old one.

| | AngularJS (1.x) | Modern Angular (2 through 22) |
| --- | --- | --- |
| What it is | The original framework | A rewrite, then evolved in place under semantic versioning |
| Status | Support ended in January 2022 | Angular 22 is active; Angular 21 is in LTS |
| Language | JavaScript | TypeScript for the framework and for applications |
| How UI is organized | Controllers, directives, and `$scope` | Components as the unit of the interface |
| How values flow into templates | Famous for automatic two-way binding and a digest cycle | Explicit inputs and outputs, with signals as the current reactivity model |
| How code is grouped | AngularJS modules | NgModules for many years; standalone building blocks are now the default |
| When work happens | Templates were largely interpreted in the browser | Templates are compiled, including ahead of time, so the client does less setup |
| Performance pressure | The digest cycle struggled on large and mobile screens | Ivy, lazy loading, and the current build pipeline (Vite and esbuild) target large applications |
| Official tooling | Community tooling around the framework | First-party CLI, language service, DevTools, update guide, and migrations |
| How you move forward | No supported upgrade inside 1.x beyond its final releases | One major at a time, with `ng update` and a published deprecation window |
| Safe mental model | A finished product you may still have to read | The framework to learn for new work |

If you are maintaining an AngularJS application, the practical question is migration risk, not syntax trivia. If you are learning Angular now, start on the current docs. Learning `$scope` first will not make modern Angular easier.

## Main characteristics of modern Angular

These are the characteristics the current official overview uses to describe the platform. Each one is included here for what it is and why it exists, not as a tutorial.

**TypeScript is the application language.** Types make contracts visible: a payment amount is a number, a booking reference is a string, a customer is an object of a known shape. In a large codebase that is reviewed by people who did not write it, that visibility prevents a category of mistakes before the code runs. The language service then uses those types for completion, navigation, and refactoring in the editor.

**Components are the unit of the interface.** A product screen is built by composing encapsulated pieces rather than by growing one page controller. A seat map, a fare summary, and a passenger form can be owned, tested, and reused separately. How components are structured is a later topic; the historical point is that this model replaced controllers and scopes.

**Signals are the reactivity model Angular is investing in.** A signal is a value that notifies the parts of the application that read it. Combined with compile-time work, this lets Angular update less of the page, and it gives developers a simpler story than “something somewhere may have changed.” Signal-based forms and asynchronous resources reached stable status in Angular 22.

**Rendering is not limited to the browser.** Server-side rendering and static site generation, with hydration, exist so that a public page can arrive as HTML. That matters for storefronts and content sites, where the first paint and discoverability are part of the product. Angular began life as a client-side single-page framework; the current platform also covers the server.

**Dependency injection is built in.** A component can receive a shared service, such as a session or a fare calculator, without constructing it or looking it up globally. Large applications need one answer to “where does this shared object come from?”

**Routing, forms, and internationalization are first-party.** A multi-step booking flow needs URLs, guards, and lazy loading. A transfer form needs a standard way to participate in validation. An airline selling tickets in many countries needs translations and locale-aware formatting, including ICU message syntax. Keeping these in the platform is what makes Angular a workshop rather than a view library.

**Security defaults are part of the framework.** Sanitization and Trusted Types support are designed, with Google’s security engineers, to block common cross-site scripting and related mistakes unless the developer opts out for a specific trusted value.

**The tools are part of the product.** The CLI creates and builds projects and runs `ng update`. DevTools inspects the running application. The build uses Vite and esbuild so that large codebases stay practical to compile. Updates are expected to be assisted by schematics that have already been exercised inside Google.

**Every change is checked against Google’s monorepo.** Angular commits are tested against the Google applications that depend on the framework, including products the size of Google Cloud. That is why the project can promise a stable public API and still move quickly: a break is more likely to be caught before a release than after a bank has installed it.

**Releases are predictable, and old APIs leave on a schedule.** Majors, minors, patches, release candidates, and the “developer preview” and “experimental” labels each have a defined meaning. A deprecated API remains for at least one major version, with a documented replacement. Features under developer preview or experimental are exempt from that promise and can change even in a patch. For a regulated product, that distinction decides what is allowed in production.

**The project is developed in public.** The source is on GitHub, the roadmap is published, and larger design changes are circulated as requests for comments. The framework you learn is not a closed vendor SDK, even though a Google team leads it.

## Advantages and disadvantages

### Advantages

- **One consistent way to build a large product.** Routing, forms, dependency injection, testing, and the build sit in one design. Squads on a commerce or banking program can review each other’s work without first translating between stacks.
- **A support calendar a company can plan around.** Active support and long-term support are published. Security patches during the LTS window are a procurement requirement in many enterprises, not a nice-to-have.
- **Upgrades are designed as migrations.** `ng update` and the update guide exist because the team expects applications to move forward every year. The Google monorepo is the rehearsal for those migrations.
- **TypeScript and editor support scale past a single author.** Refactoring a shared account model across a large frontend is a language-service problem as much as a framework problem.
- **Security and internationalization are default concerns.** A global airline or a retail bank does not want each team to invent escaping and pluralization.
- **It has already been used at high scale.** The official docs point to Google products, from Google Fonts to Google Cloud, as production proof. The same architecture is what internal platforms and customer portals adopt when many teams share one frontend.

### Disadvantages

- **The initial learning investment is real.** TypeScript, the template syntax, dependency injection, and the CLI are all part of writing even a modest application. A one-page campaign site does not need that machinery.
- **The platform is opinionated.** Teams that want to assemble every layer themselves will feel resisted. The benefit of the workshop is also its cost: you are expected to work with its grain.
- **Major versions do not stop.** A yearly major, previously a six-month major, means an upgrade program. The tooling lowers the cost; it does not remove the need to schedule the work, retest critical flows, and train people when a default changes.
- **The public memory of the framework is noisy.** Search results still offer AngularJS answers, early Angular 2 courses, and NgModule-first tutorials from before standalone components became the default. Learners who cannot tell those eras apart think the framework is contradictory.
- **The reputation of the rewrite lingers.** Some organizations still hear “Angular” and remember a forced rewrite. That experience was specific to leaving AngularJS. It is a poor prediction of an upgrade from a supported Angular version to the next one, and it is a good reason to be careful when reading second-hand advice.
- **Preview APIs are tempting.** Signals, and the features around them, arrived in stages. Code written against an experimental API can need rework before that API is covered by the stability policy. Production systems in regulated environments usually wait for stable.

Angular pays off when the application, the team, or the expected lifetime is large. It is a heavy choice when the page is small and short-lived.

## Real-world and enterprise use

The official overview is specific about Google’s own use. Angular is maintained for stability in some of Google’s largest products, including Google Cloud, and large Google web applications, from Google Fonts to Google Cloud, are built on it. Every commit is run against the tests of the Google applications that depend on the framework. That relationship is the practical reason enterprises trust the release process: the framework vendor runs it in products that cannot casually break.

Outside Google, the same pressures show up in industries that look different on the surface and alike in their software.

**Commerce.** A storefront has a public catalog that must appear quickly, a cart and checkout that must not disagree with inventory, and an internal suite for merchandising, refunds, and fraud review. Those surfaces share models and validation rules, and they are worked on by different teams. Server rendering serves the public pages. A component model and a shared design system serve the tools behind the login. A predictable upgrade path matters because a checkout is not rewritten for the sake of a framework release.

**Banking and financial services.** Portals for customers and desktops for operations staff live for years, accumulate regulatory rules, and demand auditability. TypeScript contracts, testable services, access control around routes, and a documented support window fit the way these programs are governed. The AngularJS migration era is still relevant here: some institutions carried 1.x systems forward longer than the public hype cycle, precisely because a hybrid cutover was safer than a big-bang rewrite.

**Airlines and other operational businesses.** A booking path is a long transaction with fares, ancillaries, passengers, and payments. An agent desktop is a dense application used all day, often localized, often integrated with older back-end systems. Internationalization, form behavior, and the ability to load features only when a role needs them are not decorative features in this setting. They are how the application stays usable.

**Internal enterprise platforms.** The less visible Angular applications are often the valuable ones: claims handling, logistics consoles, policy administration, clinical or campus systems. Several teams commit to one repository for years. A convention-heavy framework reduces the time those teams spend negotiating structure, which is the cost center that actually dominates.

The common thread is not the industry. It is a long-lived web application, more than one team, and a preference for a platform with a published support policy. Where those conditions are absent, a smaller stack is often the better engineering choice.

## Common misconceptions

**“Angular is a language.”** It is a framework and platform. Applications are written in TypeScript, HTML, and CSS. The roadmap states this directly because the confusion is common.

**“AngularJS and Angular are the same framework at two version numbers.”** AngularJS is the 1.x predecessor. Its support has ended. Modern Angular is the rewrite first released as 2.0.0, still under active development. Sharing a name does not make an AngularJS controller valid in an Angular 22 application.

**“There is no version 3 because that release failed or was abandoned.”** Version 3 was skipped so the router package and the rest of the framework could share one number. Angular 4 was the scheduled next major, intended to be compatible with Angular 2.

**“Every major version is another rewrite.”** The rewrite was the passage from AngularJS to Angular 2. Later majors, including the jump to 4 and the releases through 22, are semantic-versioning events. They can contain breaking changes. They ship with deprecations and, in many cases, automated migrations. Treating an Angular 15-to-22 upgrade as if it were an AngularJS rewrite produces the wrong plan and the wrong level of fear.

**“Angular only builds single-page applications in the browser.”** Client-side applications were the original center of gravity, and the roadmap still introduces Angular that way. Current Angular also supports server-side rendering, static generation, and hydration. A product can be a highly interactive console, a rendered public site, or both.

**“Angular is only a legacy enterprise framework.”** AngularJS is the legacy framework. Angular 22 was released in June 2026, with a published schedule that already names the 2027 line. The enterprise adoption is real; the idea that development stopped after the rewrite is not.

**“The complicated Angular you find in an old tutorial is the Angular you should learn.”** Tutorials written around AngularJS, around early NgModules, or around pre-Ivy builds describe real historical APIs. Several of those defaults have changed, notably the move to standalone components and the arrival of signals. The overview and the versioning guide on angular.dev describe the framework as it is now. An old tutorial can still teach a useful idea and a retired default in the same paragraph.

**“Two-way binding everywhere is the Angular style.”** It was the AngularJS experience that many people remember. Modern Angular can bind a form control to data, and signal forms continue that kind of convenience, but the application model is explicit components and tracked state. Expecting every field to magically write back through `$scope` is an AngularJS expectation.

**“If Google maintains it, the API will never break, or the opposite, that Google will abandon it.”** The versioning policy is the actual contract. Stable APIs break only under that policy, with notice. Preview and experimental APIs are outside the contract. Support lasts for a published window, not forever, which is why AngularJS could be retired on a stated date while Angular continued.

**“You should wait for the next major version before learning.”** The concepts that have lasted since Angular 2 — TypeScript, components, dependency injection, routing, and the release train — are the durable part. Release-specific APIs should be learned from current docs, with stability labels taken seriously. Waiting for a final, unchanging Angular repeats the mistake of 2014, when people treated a moving release candidate as either permanent or pointless.

## Key takeaways

- Angular is a TypeScript web framework and the platform of tools around it, maintained in the open by a team at Google. It is not a language, and it is not AngularJS.
- It was created so large browser applications could stay aligned with their data and understandable to more than one team. AngularJS proved that approach in 2010–2012 and later hit limits in performance, mobile, and structure.
- Angular 2, released on 14 September 2016, was a deliberate rewrite. Migrations could be incremental, but the programming model changed.
- There is no Angular 3 because the packages needed one shared version number. From Angular 4 onward, new majors are scheduled evolution under semantic versioning.
- Ivy, standalone components, and signals are the main technical eras after the rewrite. They explain why older tutorials disagree with current docs.
- AngularJS support ended in January 2022. In December 2026, Angular 22 is the active major and Angular 21 is in long-term support. A major version is supported for about two years.
- The framework earns its weight in long-lived, multi-team products such as commerce platforms, banking portals, airline operations tools, and large internal systems, including Google Cloud. It is a poor fit for a tiny, short-lived page.
- Learn from angular.dev, check the stability label of any new API, and treat “Angular 2,” “Angular 4,” and “AngularJS” in old material as historical context rather than as separate products you must master.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path this repository follows. Includes the clarification that Angular is a platform and framework, not a language.
- [What is Angular?](https://angular.dev/overview) — current official overview: framework goals, platform features, Google production use, security, and tooling.
- [angular.dev](https://angular.dev/) — official documentation home.
- [Angular blog](https://blog.angular.dev/) — release announcements and design notes from the Angular team.
- [Versioning and releases](https://angular.dev/reference/releases) — semantic versioning, the 12-month major cadence introduced with Angular 22, support windows, and the statement that AngularJS means all 1.x versions. This is the source for the December 2026 support status used above.
- [Keeping your Angular projects up-to-date](https://angular.dev/update) — how `ng update` and the update guide fit the release policy.
- [Angular press kit](https://angular.dev/press-kit) — naming and branding, including the note that AngularJS is the 1.x predecessor and that its long-term support has ended, and the 2023 logo change with v17.
- [Angular, version 2: proprioception-reinforcement](https://opensource.googleblog.com/2016/09/angular-version-2-proprioception.html) — Google Open Source Blog republication of the 2.0 announcement (Jules Kremer, Angular Team), including the move to semantic versioning. The release commit is dated 14 September 2016.
- [AngularJS version support status](https://github.com/angular/angular.js/blob/master/docs/content/misc/version-support-status.ngdoc) — the AngularJS project’s own notice that support ended in January 2022.
- [Announcing Angular v22](https://blog.angular.dev/announcing-angular-v22-c52bb83a4664) — June 2026 release announcement for the current active major. The versioning guide records the release date as 3 June 2026.
- [Angular v22 release](https://angular.dev/events/v22) — official event page for that release, including the APIs marked stable.
