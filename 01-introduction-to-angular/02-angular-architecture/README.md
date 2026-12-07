# Angular Architecture

Architecture is the second topic in the Introduction to Angular section of the [Angular Developer Roadmap](https://roadmap.sh/angular). The [history lesson](../01-angular-and-history/README.md) established what Angular is and why it exists. This lesson describes how an Angular application is organized: the roles the framework defines, why those roles are separate, and how an application starts and keeps running.

The lesson stays at that level. Writing a component, a template, a service, or a route in full is a skill of its own, and the pages linked at the end are the references for those details. The files under `examples/` show the shape of an application so the roles are visible. They are reading material. They are not a project you can run.

A useful picture is a wholesale order office. Clerks work at desks. Each desk has a form. A shared back office holds the order book and the release rules. A receptionist sends each visitor to the right desk from the number on the ticket. Angular’s architecture is that office, expressed as code. The sections below name the desks, the forms, the back office, and the receptionist, and explain why the office is laid out this way.

The description was checked against the current guides on [angular.dev](https://angular.dev/overview) for components, templates, directives, pipes, dependency injection, NgModules, and routing, and against the Angular 19 release notes for the standalone default. The roadmap decides the scope of the topic. The guides decide the technical meaning.

**Status in December 2026.** Angular 22 is the active major version. Since Angular 19, components, directives, and pipes are standalone by default. The Angular team recommends that style for new code. NgModules remain part of the framework so existing applications keep working and can move over gradually. The building blocks in this lesson are the same in both styles. What changes is where those blocks are registered and how the application starts.

## What Angular architecture is

Angular architecture is the set of roles in an application and the rules for how those roles cooperate. A component owns a region of the screen. A template describes what that region looks like. A service holds a rule or a data source that several regions share. Dependency injection delivers the service. The router decides which region is on screen for the current URL. These are job descriptions, with boundaries the framework can check.

The official component guide describes the result as a tree. One root component contains other components, those contain further components, and the whole interface is that tree rendered into the page. The official dependency-injection guide describes the other half: classes receive the objects they need instead of constructing them. The official routing guide describes navigation: a URL selects a component, and an outlet in a template is the place where that component appears. Architecture is those three ideas working as one system.

Folder names are a reading aid on top of this system. A directory called `components` or `services` helps a team find a file. The directory does not give the file its role. A class becomes a component because it is marked as one and paired with a template, whether it lives in a feature folder, a flat folder, or beside the service it talks to. Teams choose a layout and keep it stable. The layout is a local convention. The roles below are the framework.

This is also why Angular is described as opinionated. The framework arrives with the roles already named. A team still decides what a particular component or service is responsible for. The team does not invent, for each new screen, whether shared rules live in the template, in a global function, or in an object passed around by hand.

## Why Angular uses a structured architecture

The history lesson described the failure mode of a large web application: the screen and the data drift apart, teams invent incompatible structures, and important rules hide inside code that can only be checked by clicking through a browser. Architecture is the concrete answer to that failure mode. Each problem is given a home, and the homes have boundaries.

Consider a distributor’s order desk without those boundaries. One file reads the open orders, decides which orders may be released, writes rows into the page, formats currencies, and remembers which detail the clerk opened. The file works on the first day. On the second day a second developer adds a supervisor screen that also releases orders, with a slightly different rule copied into a second file. The two screens disagree, the formatting is different, and a refresh forgets which order was open because the URL never changed. Nothing in the code is illegal. The structure simply never made the disagreement visible.

Angular’s structure makes that split the normal path. The release rule has a service to live in, so both screens call it. The currency formatting has a pipe, so it stays a display concern. The open detail has a route, so the URL is the record of what the clerk is looking at. The screen itself is a component, so the markup for a queue is a separate unit from the markup for a detail. A reviewer can ask “which role does this code belong to?” and the answer is a location in the architecture, not a matter of taste that has to be renegotiated for every feature.

The cost is real and is discussed later. A small page takes on more machinery than it would need alone. The structure pays that cost back when a second person, a second screen, or a second year arrives. That is the same bet the platform makes everywhere else: shared conventions in exchange for applications that stay understandable as they grow.

## Component-based architecture

The unit of the interface is the component. The official anatomy of a component is a TypeScript class, an HTML template, and a CSS selector. The class handles what the region does: it holds the data the template shows and responds to what the user does. The template controls what is rendered. The selector is the tag other templates use to place this region. Styles can travel with the component so that its appearance is encapsulated with its markup. A component may keep the template and styles inline, or in neighboring files. Either choice is the same architecture. The split between behavior and presentation is what matters.

Angular creates an instance of the component for every matching element it finds. That element is the component’s host. The rendered template is the component’s view, and it is placed inside the host. A queue template that contains three order-summary tags produces three order-summary instances, each with its own view. Composition is ordinary nesting, repeated until the screen is complete.

The resulting shape is a tree with a single root. The root is the application shell: the parts that stay in place, such as a header and the slot where pages appear. Pages and widgets are nodes further down. Data and events travel along the branches. Shared services, introduced below, are how two branches communicate when neither is inside the other.

A component is a specialized directive: a directive that always has a template. The framework keeps that relationship because the UI is built by attaching behavior to elements, and the most common attachment is “this element has its own view.” Other directives, described in the next section, attach behavior to elements that already belong to some component’s template. One component is allowed on a given host element. The view has one owner.

This model is the successor to the AngularJS controller and `$scope`. The durable idea, a view with logic behind it, stayed. The unit changed. Modern Angular applications are trees of components from the root outward, in standalone applications and in NgModule applications alike.

## The architectural building blocks

The blocks below are the vocabulary of an Angular application. Each one has a job. Keeping the job intact is most of what “good Angular architecture” means in practice. The diagram shows how they sit together. The table after the descriptions uses the order desk as a concrete map.

```mermaid
flowchart TB
  app[Angular application]
  app --> ui[Interface]
  app --> shared[Shared application logic]
  app --> navigation[Navigation]
  app --> registration[Registration]

  ui --> components[Components]
  ui --> templates[Templates]
  ui --> directives[Directives]
  ui --> pipes[Pipes]

  shared --> services[Services]
  shared --> di[Dependency injection]

  navigation --> router[Router]

  registration --> standalone[Standalone imports]
  registration --> ngmodules[NgModules]
```

The interface is what the user sees and operates. Shared logic is what must stay consistent no matter which screen is open. Navigation chooses a screen from the URL. Registration is how the framework is told which pieces belong together. In current applications that registration lives on the standalone building blocks themselves. In traditional applications it lives on NgModules. Both styles use the same interface, the same services, and the same router.

### Components

A component owns one region of the interface. In the order office, the queue is a component, the detail panel is a component, and the card that shows a single order is a component. Ownership means the region’s data, the actions it offers, and the template that renders it stay together, and other regions use it through its selector.

The reason for the boundary is change. A team can revise the order card without rewriting the queue, and can place the same card on the queue and on the detail. The card does not fetch the order book. The card does not decide whether a release is legal. It renders an order it was given and leaves shared decisions to a service. When a component starts doing the work of a service, a pipe, and a router at once, the tree still compiles, and the architecture has been bypassed.

Components also own their conversation with neighboring components. A parent passes an order into a child. A child reports that something happened, such as a clerk choosing a row. That parent-child path is how data moves along a branch of the tree. It is the right path when the two components are composed together. It is the wrong path when two distant screens need the same order book: those screens share a service instead of passing the book down through every component in between.

### Templates

A template is the HTML of one component, extended with Angular’s template syntax. It declares the structure of the view: which child components appear, which directives attach to which elements, which values are shown, and which user actions are reported back to the class. Bindings connect the two directions. Values flow from the class into the template. Events flow from the template back to the class.

The template is a declaration of what the view should be. The class remains the place that decides. A total is formatted in the template with a pipe. The decision that an order may be released stays in a service, and the template displays the consequence. This is the same separation that makes the view a function of state: the template describes the picture, and Angular updates the picture when the state the template reads has changed.

Templates are compiled. That compilation is what lets Angular understand the bindings, the child components, and the pipes ahead of the user interacting with the page. The architectural consequence is that a template’s dependencies must be known to the compiler. Standalone components list them in an `imports` array. NgModules list them through the module that declares the component. The requirement is the same. The place you write it down differs, and that difference is the subject of the two architecture styles later in this lesson.

### Directives

A directive adds behavior to an element or to another component. It is the right tool when the same behavior should be applied in many places and those places already have their own markup. Official guidance draws the line clearly: if you need your own markup and your own view, write a component; if you need to attach behavior to something that already exists, write a directive.

Angular uses three kinds:

| Kind | Architectural job |
| --- | --- |
| Component | A directive with its own template. The unit of the interface. |
| Attribute directive | Changes the appearance or behavior of an existing element, component, or directive. A highlight, an autofocus, or an overdue marker is this kind. |
| Structural directive | Changes the layout by adding or removing elements in the DOM. |

Built-in directives cover behavior the framework wants to offer everywhere, including the router’s link directive, which turns an ordinary anchor into navigation that stays inside the application. Application code adds directives for behavior that is specific to the product and still not worthy of its own view. An order desk might mark a host element when the order is overdue. The row remains part of the order-summary template. The overdue treatment has one definition and many attachment points.

The boundary with components is practical. A directive that grows its own structure, its own child views, and its own screen-sized state has become a component and should be one. A component that exists only to color a host element is a directive wearing a heavier costume.

### Pipes

A pipe transforms a value for display inside a template expression. The syntax uses a vertical bar, so a total can be written as a currency string and a timestamp as a date, according to the user’s locale. Angular ships pipes for currency, dates, decimals, percentages, text case, and a few other display jobs. An application can define its own when a product-specific formatting rule is used in more than one template.

Conceptually a pipe is a function from a value to a display value. That small definition is the whole architectural point. Formatting a total as currency is a display concern, and it belongs where the display is declared. Deciding that the total is wrong, or that the order may not ship, is a domain concern and belongs in a service. Pipes are also a poor place to hide work with side effects, such as calling a server. Each time the view is refreshed, a pipe may run again. A transformation that only returns a new representation of its input stays safe under that arrangement.

The same formatting is sometimes needed outside a template, in a service that builds a message or a file. The pipe class is the wrong thing to inject there. The official guidance is to keep the transformation as ordinary code that the pipe and the service can both call. The architectural reading is simple: a pipe is a template operator, and shared calculation has a life outside the template.

### Services

A service is a TypeScript class that holds functionality or state the interface needs and that no single template should own. The current way to mark one is the `@Service` decorator. Official documentation describes that decorator as shorthand for `@Injectable({ providedIn: 'root' })`, which is the form still visible throughout existing codebases. With the default, the service is available throughout the application as one shared instance.

The dependency-injection guide lists the kinds of work services usually take on:

- Talking to a server for data, so components are spared the details of requests.
- Holding state that several components or pages share.
- Authentication and access control.
- Logging and a common way to report errors.
- Events that are not tied to one component.
- Reusable calculations and validation.

In the order office the service is the back office. The queue and the detail panel both need the open orders and the release rule. If each screen kept its own copy, a release on one screen would leave the other screen showing yesterday’s status. One `OrderDesk` service is the shared book. Components ask for it. They do not construct it, and they do not reach into each other’s fields to find it.

A service stays on its side of the boundary when it knows about orders and knows nothing about HTML elements. The moment a service starts finding elements in the document and rewriting them, view logic has leaked into the shared layer. That service becomes difficult to use in a test, on the server, or from a second screen that wanted the rule without the markup. Components call services. Services return decisions and data. Templates render the result.

### Dependency injection

Dependency injection is how a class receives a service, a configuration value, or another dependency instead of creating it internally. The official guide names two actions. Providing makes a value available. Injecting asks for it. Angular components, directives, and services participate automatically: they can inject dependencies, and they can make further dependencies available.

The reason this is part of the architecture, and not an optional convenience, is identity and replaceability. When the queue and the detail panel both inject `OrderDesk`, they receive the same application-wide instance, so there is one order book. When a test injects a replacement, the component can be exercised without a server and without a browser. When a configuration value such as an API address is provided at startup, the components that need it do not hard-code an environment. The dependency is a declared relationship. The injector is the system that honors it.

At startup Angular creates the application injector and fills it from the providers registered for the application, together with services that are marked as application-wide. That injector is the one this lesson relies on. Angular can also create more local injectors for parts of the component tree. Local injectors matter when a value should exist only inside one feature. They are a refinement of the same mechanism. The architectural idea to keep now is the simpler one: construction of shared objects is centralized, and consumers ask.

Creating a service with `new` inside a component opts out of this system. The component receives a private object nobody else can see, and a test can no longer substitute a different one without rewriting the component. The injector exists so that line is unnecessary.

### Modules

Two different things are called modules, and mixing them up makes the rest of the architecture harder to read.

A JavaScript module is a file. `import` and `export` decide which classes a file shares with other files. Every Angular style uses JavaScript modules. They are the language’s own way of splitting a program.

An NgModule is an Angular class marked with `@NgModule`. The official guide assigns it two responsibilities: declaring the components, directives, and pipes that belong to it, and adding providers to the injector for the code that imports it. Its metadata also imports other NgModules or standalone building blocks, and it can export declarations so other modules’ templates can use them. The root NgModule can list the component that bootstraps the application.

NgModules were the original way to give the compiler a scope. A template can only use the components, directives, and pipes visible in its compilation scope. The NgModule was that scope. It was also a dependency-injection boundary. The combination is why a traditional Angular application has files such as `AppModule` and `OrderQueueModule` in addition to its components.

Since standalone building blocks became the recommended style, an NgModule is no longer required to build an application. The Angular team’s current guide says to use standalone components for all new code, and to use the NgModule guide to understand existing code. NgModules are still a real part of the framework. Many enterprise applications are organized around them, libraries still ship them, and a standalone component is allowed to import an NgModule when that is how a dependency is published. They are the traditional registration mechanism. New application code uses the standalone mechanism instead, described in its own section below.

An NgModule does not replace the other building blocks. It groups them. A module with no clear boundary, the well-known “shared” module that re-exports every widget in the product, groups everything and therefore explains nothing. The value of a module was always the boundary, not the file.

### Router

The router maps URLs to components. The official routing guide splits that job into three parts. Routes define which component belongs to which URL. An outlet is a placeholder in a template where the chosen component is rendered. Links let the user move between routes without a full page load.

A single-page application loads its HTML document once. After that, the router owns navigation. The clerk who opens `/orders` sees the queue. The clerk who opens `/orders/SO-10482` sees that order. Refreshing the browser loads the same document and the router restores the same screen, because the URL, not a private field in a component, is the source of truth for “where am I?”. A colleague can be sent the link. The shell around the outlet, the header and the navigation, stays in place. The outlet’s contents change.

The router is also the natural seam for the size of an application. A route can load a feature’s code when the user first visits that URL, so an order desk does not download the reporting screens during the morning rush on the queue. The router can protect navigation, for example by requiring a signed-in clerk before the desk opens. Nested routes let a feature own a section of the URL. Those capabilities are part of why the router is an architectural block and not a convenience function. How each one is configured belongs with routing itself. What matters here is the role: the URL selects a component, and the rest of the tree stays where it is.

Putting navigation only in component state gives up that role. The screen changes, the address bar does not, and the architecture’s record of place is lost.

## How the building blocks interact

The blocks are ordinary collaborators with strict directions. The diagram follows one branch of the tree and the shared service beside it.

```mermaid
flowchart LR
  parent[Parent component]
  child[Child component]
  template[Child template]
  injector[Application injector]
  service[Service]

  parent -->|"passes the data this view needs"| child
  child -->|owns| template
  template -->|"reports user actions"| child
  child -->|asks for a dependency| injector
  injector -->|returns the shared instance| service
  service -->|"returns decisions and data"| child
  child -->|"may report an event"| parent
```

Read it as one request on the order desk. The queue is the parent. It asks the injector for the order desk and receives the application-wide instance. It asks that service for the open orders. Its template creates an order-summary child for each order and passes that order in. The child’s template shows the customer, the date, and the total. A pipe formats the date and the money. A directive may mark the row. The child does not ask the server. When the clerk presses Release, the template reports the action to the queue component, and the queue calls the service. The service applies the release rule. The summary re-renders from the order it was given.

The directions are the design:

- **Down the tree,** a parent supplies what a child view needs. The child is reusable because it did not go and find that data itself.
- **Up the tree,** a child reports events. The parent decides what an event means in this context. The same order card can be placed somewhere that does not offer release.
- **Sideways, through the injector,** any component can reach a shared service. This is how the queue and the detail panel share an order book without one of them containing the other.
- **Inside the template,** pipes and directives refine the view. They do not become a second place to store the order book.
- **From the URL,** the router chooses which page component occupies the outlet. The page component then runs the collaborations above.

A failure of architecture is almost always a reversed arrow. The template decides a business rule. The service edits the document. The child component reaches up and rummages through the parent. The page constructs a private service and the detail panel never sees the release. The framework will render all of those mistakes. The roles exist so a team can recognize them as mistakes.

## Application bootstrapping and execution flow

Bootstrapping is the passage from a loaded page to a live component tree. The two architecture styles enter through different front doors, and the walk through the building is the same after that. The standalone door is the one current documentation teaches. It is the flow drawn here. The NgModule door is described immediately after the diagram.

```mermaid
flowchart TD
  document[The browser loads one HTML document]
  entry[The application entry calls bootstrapApplication]
  injector[Angular creates the application injector]
  root[The root component is created on its host element]
  shell[The root template renders the shell and an outlet]
  match[The router matches the current URL to a route]
  page[The matching page component renders in the outlet]
  collaborate[Page components inject services and compose children]
  later[A later in-app navigation is matched again]

  document --> entry
  entry --> injector
  injector --> root
  root --> shell
  shell --> match
  match --> page
  page --> collaborate
  collaborate --> later
  later --> match
```

The document contains the application script and a host element whose tag matches the root component’s selector, for example `<order-app>`. The entry point passes the root component class and an application configuration to `bootstrapApplication`. Angular creates the injector, registers the providers from that configuration, and makes application-wide services available. `provideRouter` is the provider that installs the router and the route table.

Angular then finds the host element, creates the root component, and renders its template. The shell appears: a header, a link back to the queue, an outlet. The router reads the URL, selects the matching component, and renders it inside the outlet. That page component injects `OrderDesk`, receives the shared instance, and its template composes child components, directives, and pipes. The tree is now the screen the clerk sees.

A later click on an in-application link changes the URL. The router replaces the component in the outlet. The browser does not request a second document, and the root component remains. When the clerk releases an order, the service updates that order and Angular brings the rendered view back into agreement with the state the templates read. The mechanism of that update has changed across the life of the framework. The architectural guarantee has not: the view follows the state held by components and services, and application code does not walk the document updating elements by hand.

The traditional front door calls `platformBrowser().bootstrapModule` with a root NgModule. The module’s `bootstrap` list names the root component, which is also one of its declarations. Providers collected from that module and from the modules it imports are loaded eagerly and made available to the whole application. From the moment the root component exists, the diagram above describes this application too: a shell, an outlet, a matched page, injected services, and a view kept in step with state.

Two consequences follow for anyone reading a codebase. First, find the entry. `bootstrapApplication` means the standalone door. `bootstrapModule` means the NgModule door. Second, the rest of the diagram is the product. An architecture review that stops at the choice of door has not yet looked at the tree, the services, or the routes, which is where the order desk either stays coherent or does not.

## Modern standalone architecture

Standalone is the current way to organize an Angular application. It was introduced in Angular 14, became the style the documentation and the CLI teach, and in Angular 19 became the default for components, directives, and pipes. In current versions a component is standalone unless it says otherwise. You write the class, the template, and the selector. You list, in the component’s own `imports`, the child components, directives, and pipes that the template uses. There is no module class whose job is to declare the component.

The application starts by bootstrapping that root component directly:

- The entry calls `bootstrapApplication` with the root component and an `ApplicationConfig`.
- The configuration’s `providers` array installs application-wide capabilities. The router is installed with `provideRouter` and a route table.
- Services marked with `@Service` are available from the application injector without being listed in a module.
- Each component’s `imports` array is the compilation scope for its template.

The gain is directness. To understand what the order summary can render, you read the order summary. Its dependencies are written on it. A missing pipe is a local fact, visible at the component, instead of a fact about a module that might be three imports away. The route table maps URLs to components in the same direct way. A route can defer loading a standalone component until the URL is visited, so the registration style and the loading boundary line up: the unit you route to is the component itself.

Standalone does not remove NgModules from the platform. A standalone component may import an NgModule when a library still publishes one, and a standalone bootstrap can collect providers from an existing NgModule while an application is in the middle of a move. Those are bridges. The shape of new code is the component, its imports, the providers at bootstrap, and the route table. The reference for that shape is [`standalone-architecture.ts`](./examples/standalone-architecture.ts).

## Traditional NgModule-based architecture

The NgModule style is the original architecture of modern Angular, from the first stable release through the years before standalone became the recommendation. You will meet it in existing enterprise systems, in older teaching material, and in libraries that still export a module. The official guide is explicit about its audience: it exists so you can understand that code. New code uses standalone building blocks.

An NgModule application still consists of components, templates, directives, pipes, services, and routes. Around them sits a module class. A feature module such as an order-queue module declares the components, directives, and pipes that make up that feature. Components declared in the same module can use each other in their templates. Other modules can use those pieces only when the feature module exports them. The feature module imports `CommonModule` for the common template features, and it imports the router module when its templates contain links and outlets. It does not import `BrowserModule`. That module belongs to the root, once, where it sets up browser infrastructure and re-exports `CommonModule`.

The root module imports the feature module, imports `RouterModule.forRoot` with the route table, declares the shell component, and lists that shell in `bootstrap`. The `forRoot` name is a long-standing convention: this configuration is for the root of the application, and the providers it contributes are part of the eager application setup. Feature routes that need router directives import `RouterModule` without configuring a second router. The entry point calls `platformBrowser().bootstrapModule` with the root module. Angular reads the bootstrap component, creates it on the matching host element, and the tree proceeds as in the execution flow above.

Because standalone is the default since Angular 19, a component that belongs to an NgModule has to say so, with `standalone: false`. Before Angular 19 the default was the opposite, so older files often omit the flag and are still NgModule components. Reading the flag, and the presence of a nearby `@NgModule`, tells you which compilation scope you are in. Adding an `imports` array to a component that is declared by an NgModule is an error. In that style the module owns the scope.

Services sit slightly aside from this story. An application-wide service uses the same `@Service` marker in both styles, because that marker registers it with the root injector rather than with a particular module. Listing a service in a module’s `providers` is the older registration, and it remains the tool when a service should be scoped to a module rather than shared by the whole application. The reference for the traditional shape is [`ngmodule-architecture.ts`](./examples/ngmodule-architecture.ts).

The usual pressure points of this style are the ones standalone was designed to relieve. Dependencies of a template are indirect: you inspect the component, then its module, then the modules that module imports, then what those modules export. A large shared module accelerates the first weeks and obscures every week after that. The benefit that made the style workable for years is also real. A feature module is a named boundary, a place to attach providers, and a unit teams already know how to lazy-load. An existing application built this way can adopt standalone one feature at a time. A wholesale rewrite is a product decision, not a requirement of the framework.

## Standalone and NgModule compared

The two styles organize the same building blocks. The diagram is the registration difference drawn on its own, without the order-desk details.

```mermaid
flowchart TB
  subgraph standaloneArch [Standalone architecture]
    direction TB
    entryS[Entry calls bootstrapApplication]
    configS[Application config provides the router]
    rootS[Root component is passed directly]
    scopeS[Each component lists its template dependencies]
    entryS --> rootS
    entryS --> configS
    rootS --> scopeS
  end

  subgraph moduleArch [NgModule architecture]
    direction TB
    entryM[Entry calls bootstrapModule]
    rootM[Root NgModule]
    bootM[bootstrap names the root component]
    scopeM[declarations, imports, and exports define visibility]
    entryM --> rootM
    rootM --> bootM
    rootM --> scopeM
  end
```

In the standalone style, the component you can see is the component the compiler can see, and the entry point names that component. In the NgModule style, the module is the compilation and provider boundary, and the entry point names the module. After startup, both have produced a root component, an injector, a router, and a tree.

| Question | Standalone, the current default | NgModule, the traditional style |
| --- | --- | --- |
| What should new code use? | This style. Official guidance recommends it for all new code. | Keep it while understanding or gradually moving an existing application. |
| How does a template get its dependencies? | The component lists components, directives, pipes, and any NgModules in its own `imports`. | The declaring module imports and re-exports them. Sibling declarations can see each other. |
| How does the application start? | `bootstrapApplication` with the root component and an `ApplicationConfig`. | `platformBrowser().bootstrapModule` with a root module whose `bootstrap` list names the root component. |
| Where is the route table installed? | `provideRouter` in the application providers. | `RouterModule.forRoot` imported by the root module. |
| Where does an application-wide service register? | `@Service`, shorthand for `@Injectable({ providedIn: 'root' })`. | The same marker works here. A module `providers` array is the older, module-scoped alternative. |
| What does the flag look like since Angular 19? | Standalone is the default. The flag is omitted. | The component sets `standalone: false` so it can be declared. |
| What did the flag look like before Angular 19? | Authors wrote `standalone: true`. | Standalone defaulted to false, so older declarations omit the flag. |
| How does a route defer code loading? | The route can load a standalone component when the URL is opened. | The route traditionally loaded an NgModule when the URL was opened. |
| Can the two meet in one application? | A standalone component can import an NgModule, and bootstrap can collect providers from one. | A module can import standalone components, directives, and pipes. |

The practical reading rule is short. Look for `bootstrapApplication` or `bootstrapModule` to see how the application enters. Look for `standalone: false` and a declaring `@NgModule` to see a traditional compilation scope. Everywhere else, expect the current default: the component, the directive, or the pipe carries its own dependencies.

## Separation of concerns

Separation of concerns is the discipline that makes the blocks worth having. Each kind of reason to change lives in one place. The order desk makes the reasons easy to see.

The appearance of a single order changes when the design of the card changes. That reason belongs to the order-summary component and its template. The set of orders on screen changes when the query changes. That reason belongs to the queue and to the service it calls. The legality of a release changes when the business rule changes. That reason belongs to the service alone, so a supervisor screen cannot drift from the clerk’s screen. The way a total is printed changes when the locale or the currency display changes. That reason belongs to a pipe. The treatment of an overdue row, applied wherever a row appears, belongs to a directive. The address of the detail screen belongs to the router. The guarantee that both screens hold the same service belongs to dependency injection.

When a reason to change has one home, a modification stays local. The design team can revise the card while the release rule stays untouched. Finance can revise the rule while the card stays untouched. A new report can inject the same desk and trust the rule it gets.

When a reason is smeared across roles, every change becomes a search. If the release rule is partly in the service, partly in a template expression, and partly copied into a second component, a regulation change has no address. Separation of concerns is how the architecture stays true after the first release of the product, which is the moment enterprise software actually begins.

The framework draws the rooms. It does not lock the doors. A component is allowed to format strings by hand, call the network, and hold a private copy of the order book. Separation is a decision the team repeats at each boundary. Code review on an Angular team is, to a large extent, checking that a change landed in the room that owns that kind of reason.

## Benefits and trade-offs

### Benefits

- **A recognizable place for each kind of work.** People who did not write a feature can find the rule, the view, and the URL because the roles are the framework’s roles, not one team’s private dialect.
- **Shared behavior has a single identity.** Dependency injection gives every authorized consumer the same service instance, and it lets a test supply a different one without rewriting the consumer.
- **The interface is composable.** Small components with a narrow contract combine into queues, dashboards, and desks. A card that only renders an order can be used on every screen that has an order.
- **The URL is part of the design.** The router makes the current screen restorable, linkable, and separable from the shell around it. Large features can be loaded when their URL is opened.
- **Template dependencies can be made local.** Standalone imports state, on the component, what the template needs. That locality is easier to review than a chain of re-exported modules.
- **The structure scales down to a feature and up to a product line.** One order desk uses the same roles as a suite of operational tools. New teams join a convention that is already documented by the framework.

### Trade-offs

- **The first screen carries a lot of vocabulary.** A component, a template, an injector, a router, and a bootstrap entry are a large amount of machinery for a page with one form. The structure is sized for growth.
- **Registration is ceremony.** Standalone components repeat imports across files that share a toolkit. NgModules remove the repetition and replace it with indirection. Neither style is free.
- **Two legal styles coexist.** A developer who learns only the current default will misread a mature NgModule codebase, and a developer who learns only NgModules will fight the current tooling. Reading both shapes well enough to recognize them is part of the real job.
- **The framework does not enforce good boundaries.** The roles can be ignored from inside. Architecture reviews, and a shared sense of what belongs in a service, still have to be done by people.
- **Startup has a defined shape that must be learned.** The document, the entry, the injector, the root, and the outlet are more steps than “open a page and run a script.” Once learned, they are the same steps on every Angular application, which is the point of having them.
- **Moving an old application takes a plan.** Standalone adoption is incremental on purpose. Treating it as a flag day throws away the property that makes the change safe.

## Common architectural mistakes

These are mistakes of placement. The code often runs. The damage shows up when the second screen, the second developer, or the next regulation arrives.

**A component is the whole product.** One class fetches orders, applies the release rule, formats money, and owns every template. The tree has a single node, so composition, reuse, and review by responsibility never get a chance. Split the screen where the reasons to change already split.

**The template holds a business rule.** An expression in the markup decides that an order may be released. The detail panel copies a slightly different expression. The rule now has two homes and no test that can reach it without rendering HTML. The service is the home of the rule. The template displays the result.

**A pipe or a directive talks to the server.** Display operators gain side effects and start failing in ways that depend on how often the view refreshes. A pipe transforms a value. A service performs the work.

**A component constructs its service with `new`.** The queue and the detail panel each hold a private order book. Releases on one screen never appear on the other, and a test cannot substitute a fake book. Inject the service.

**A service edits the document.** Shared logic reaches out to find elements and rewrite them. The service can no longer run without a browser, and every screen inherits one hard-coded presentation. Return data. Let the template render it.

**Navigation lives in a field.** The clerk moves from the queue to a detail while the URL stays at the root. A refresh returns to the wrong screen, and nobody can send a link to an order. The router owns place.

**File imports and NgModule imports are treated as the same thing.** Exporting a class from a TypeScript file only makes the symbol available to other files. An NgModule `imports` array, or a standalone component’s `imports` array, makes a component, directive, or pipe available to a template. Both are required, and they answer different questions.

**A shared NgModule exports the entire product.** Every feature imports it because something it needs is in there. The module no longer describes a boundary, compile times and startup pay for declarations many screens never use, and deleting anything feels unsafe. A module earns its name by what it refuses to export.

**New code adopts the traditional style out of habit, or old code is rewritten in a single pass.** Official guidance recommends standalone for new work. It also describes an incremental migration for applications that already have NgModules. Choosing the traditional style for a new feature in a standalone application splits the codebase without a reason. Choosing a big-bang rewrite spends product risk on registration style. Match the surrounding application, and move existing code gradually when there is a reason to touch it.

**AngularJS structure is carried forward under the new names.** A controller, a `$scope`, and an AngularJS module are not a component, a class, and an NgModule. They belong to the previous framework. Translating them one for one reproduces the problems the rewrite replaced.

## Real-world enterprise use

The roles are easiest to see in products that have more than one screen, more than one kind of user, and a long life. Three situations cover the pattern. The worked example beside this lesson is the first of them.

**A wholesale order desk.** Warehouse clerks work the queue all day. A supervisor opens the same order from a link in a mail. Finance cares about the release rule and the currency. The queue, the detail, and the order card are components, so the card can appear in both screens and in the mail-driven link. `OrderDesk` is one injected service, so the supervisor and the clerk cannot diverge on what “released” means. Pipes format money and dates for the locale of the warehouse. A directive carries the overdue treatment so every screen marks lateness the same way. Routes make `/orders/SO-10482` the address of an order, which is what the mail must contain. The NgModule or standalone choice decides how this desk is registered. It does not decide whether the desk has one order book. That decision is the service and the injector.

**An operations dashboard.** A logistics company puts a live board in front of a shift lead: late shipments, dock capacity, exceptions. Each widget is a component composed by a page component. The widgets share a metrics service through the injector, so two tiles cannot disagree about the same dock. Pipes turn durations and ratios into something readable at a distance. The live board and the historical report are different routes, and the report’s code loads when that URL is opened, because a shift lead should not pay for it at the start of the day. The shell and the outlet stay. This is the component tree and the router doing the work a dashboard needs, without a special dashboard architecture.

**A customer portal beside an agent desktop.** An airline, a bank, or the same distributor exposes a narrow set of actions to customers and a dense set to staff. The release rules, the entitlements, and the server access are services. The two audiences receive different component trees and different route tables, often as two applications. The architecture’s contribution is that the shared rules are not trapped inside either tree. A change in policy is a change to a service both fronts already inject. How those fronts are deployed is a further decision. The split that makes the decision possible is the one in this lesson: views in components, shared policy in services, place in the router.

Across these products the review questions stay boring on purpose. Where is the rule? Where is the view? What does the URL mean? Which instance of the service is this screen holding? An architecture that makes those questions easy to answer is the one enterprise teams are paying for when they adopt Angular. The industries differ. The placement of responsibilities does not.

## Key takeaways

- Angular architecture is a set of roles and the legal relationships between them. Folder layout is a local convention on top of those roles.
- The interface is a tree of components. Each component pairs a class with a template and is used through a selector. Components are directives that own a view.
- Templates declare the view and report user actions. Directives attach reusable behavior to existing elements. Pipes transform values for display. Domain rules belong in services, not in pipes or template expressions.
- Services hold shared logic and shared state. Dependency injection supplies them, so consumers share one instance and tests can supply another. `@Service` is the current marker for an application-wide service and is shorthand for `@Injectable({ providedIn: 'root' })`.
- The router makes the URL the source of truth for which page component occupies the outlet. The application loads one document and navigates inside it.
- Startup creates an injector, the root component, and then the tree. `bootstrapApplication` is the current entry. `bootstrapModule` with a root NgModule is the traditional entry.
- Since Angular 19, components, directives, and pipes are standalone by default, and that is the style for new code. Each standalone component lists its template dependencies. NgModules remain the way to understand and to maintain traditional applications, and the two styles can meet during a gradual move.
- Separation of concerns means each reason to change has one home. The framework provides the homes. The team keeps work inside them.
- The structure earns its weight on multi-screen, multi-person, long-lived products such as order desks, operational dashboards, and paired customer and agent applications. It is a heavy structure for a throwaway page.
- The examples next to this lesson show one order desk written both ways. Read them as maps of the roles, not as an application to run.

## Examples

The three files in [`examples/`](./examples/application-architecture.md) use the same wholesale order desk.

- [Application architecture](./examples/application-architecture.md) walks through the desk at runtime: which role acts when a clerk opens the queue, opens an order, and releases it, and where the two registration styles diverge.
- [Standalone architecture](./examples/standalone-architecture.ts) is the current shape: standalone components, `bootstrapApplication`, `provideRouter`, and `@Service`.
- [NgModule architecture](./examples/ngmodule-architecture.ts) is the traditional shape: `standalone: false`, a feature module, a root module, and `bootstrapModule`.

## Official references

- [Angular Developer Roadmap](https://roadmap.sh/angular) — the learning path this repository follows. This lesson covers the architecture topic at the depth of roles and relationships.
- [What is Angular?](https://angular.dev/overview) — the platform context: components, dependency injection, and routing as framework features.
- [Essentials](https://angular.dev/essentials) — the short official introduction to the main concepts, and the assumed background in TypeScript.
- [Anatomy of a component](https://angular.dev/guide/components) — the class, template, and selector; the component tree; standalone `imports`; the note that standalone defaults to true and defaulted to false before Angular 19.
- [Component API](https://angular.dev/api/core/Component) — what `imports` means, and the rule that a component is a directive with a template.
- [Directives](https://angular.dev/guide/directives) — when a directive is the right tool, and the three kinds of directive.
- [Pipes](https://angular.dev/guide/templates/pipes) — pipes as declarative display transformations, and the guidance that pipe classes are template operators rather than services.
- [Dependency injection](https://angular.dev/guide/di) — providing and injecting, the role of services, and `@Service` as shorthand for `@Injectable({ providedIn: 'root' })`.
- [`@Service`](https://angular.dev/api/core/Service) — the decorator that marks a class as a service and makes it available to dependency injection.
- [NgModules](https://angular.dev/guide/ngmodules/overview) — the traditional compilation and provider boundary, `bootstrapModule`, and the recommendation to use standalone for new code.
- [Migrate to standalone](https://angular.dev/reference/migrations/standalone) — the incremental path from NgModules to standalone bootstrapping.
- [Routing](https://angular.dev/guide/routing) — routes, outlets, and links, and why a single-page application needs a client-side router.
- [Define routes](https://angular.dev/guide/routing/define-routes) — installing the router with `provideRouter` in an application configuration.
- [`bootstrapApplication`](https://angular.dev/api/platform-browser/bootstrapApplication) — the current bootstrap API. The root component is standalone, and providers configure the application injector.
- [`provideRouter`](https://angular.dev/api/router/provideRouter) — how a route table is provided at bootstrap.
- [`BrowserModule`](https://angular.dev/api/platform-browser/BrowserModule) — the root NgModule that sets up browser infrastructure and re-exports `CommonModule`.
- [Angular 19.0.0 release](https://github.com/angular/angular/releases/tag/19.0.0) — the breaking change that made components, directives, and pipes standalone by default, in the [Angular repository](https://github.com/angular/angular).
- [Angular blog](https://blog.angular.dev/) — release announcements and design notes, including the Angular 19 introduction linked from that release.
