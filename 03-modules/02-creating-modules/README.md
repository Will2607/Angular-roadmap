
# 03.02. Creating Modules

## 1. Introduction

Angular provides two main ways to create an NgModule:

- Manually, using the @NgModule decorator.
- Automatically, using the Angular CLI.

Both approaches produce the same Angular concept.

The CLI simply automates file creation and, depending on the
selected options, updates the configuration of existing modules.

Understanding how to create a module manually is important because
it allows developers to understand the configuration generated
by the CLI.

Although standalone components are recommended for new Angular
development, understanding NgModule creation remains important
when maintaining existing enterprise applications.

---

## 2. Creating an NgModule manually

The simplest possible NgModule requires two elements:

1. A TypeScript class.
2. The @NgModule decorator imported from @angular/core.

```typescript
import { NgModule } from '@angular/core';

@NgModule({})
export class ReportsModule {}
```

This is a valid NgModule.

However, it does not currently declare components, import
dependencies, expose template elements or register providers.

Creating an NgModule is not the same as creating an entire
application.

It simply defines an Angular configuration unit that can be
extended and integrated into an application.

### Understanding each part

`import { NgModule } from '@angular/core'`

Imports the Angular decorator used to identify and configure
an NgModule.

`@NgModule({})`

Provides Angular with metadata describing the module.

`export class ReportsModule {}`

Defines the TypeScript class representing the module and
allows other TypeScript files to import it.

An NgModule class is commonly empty because most of its
configuration is expressed through the decorator.

---

## 3. Creating a module with components

Let us imagine a financial analytics platform that needs
a report summary interface.

The implementation requires:

- ReportSummaryComponent.
- ReportsModule.

### Step 1: Create the component

File: report-summary.component.ts

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-report-summary',
  standalone: false,
  template: `
    <h2>Financial report</h2>
    <p>Revenue: 25000 USD</p>
  `
})
export class ReportSummaryComponent {}
```

The standalone property is explicitly set to false because
the component will belong to an NgModule.

### Step 2: Create the NgModule

File: reports.module.ts

```typescript
import { NgModule } from '@angular/core';

import { ReportSummaryComponent } from
  './report-summary.component';

@NgModule({
  declarations: [ReportSummaryComponent]
})
export class ReportsModule {}
```

The TypeScript import makes the component class available
inside the module file.

The declarations array tells Angular that the component
belongs to ReportsModule.

These are separate operations.

### Result

    ReportsModule
        |
        | declares
        v
    ReportSummaryComponent

Angular now recognizes ReportsModule as the owner of
ReportSummaryComponent.

However, the component is not automatically exposed to
other modules.

---

## 4. Declaring multiple components

An NgModule may own more than one component.

Suppose the financial report now requires two components:

- RevenueDetailsComponent.
- ReportSummaryComponent.

The configuration becomes:

```typescript
@NgModule({
  declarations: [
    RevenueDetailsComponent,
    ReportSummaryComponent
  ]
})
export class ReportsModule {}
```

Both components belong to the same template scope.

Therefore, ReportSummaryComponent can use
RevenueDetailsComponent in its template.

```html
<section>
  <h2>Financial report</h2>

  <app-revenue-details />
</section>
```

The component does not need its own imports array to
reference another component declared in the same NgModule.

Angular resolves the relationship through ReportsModule.

### Important rule

A non-standalone component cannot be declared in more than
one NgModule.

If several modules need to use the same component, declare
it once and expose it through the appropriate exports.

---

## 5. Adding external template dependencies

Components frequently require template functionality that
is defined outside their owning NgModule.

Consider a financial report displaying a monetary value.

```html
<p>Revenue: {{ revenue | currency:'USD' }}</p>
```

The currency formatting functionality is provided by
Angular's CurrencyPipe.

For this example, ReportsModule can import CommonModule,
which exposes common Angular directives and pipes.

```typescript
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [ReportSummaryComponent],
  imports: [CommonModule]
})
export class ReportsModule {}
```

Angular now makes the template elements exported by
CommonModule available to the components declared in
ReportsModule.

### What happened?

    ReportsModule
        |
        | imports
        v
    CommonModule
        |
        | provides common template functionality
        v
    ReportSummaryComponent

CommonModule is not required in every NgModule.

It should be imported when the module's components
need its exported template functionality.

A modern NgModule can alternatively import CurrencyPipe
directly because it is a standalone pipe.

```typescript
@NgModule({
  declarations: [ReportSummaryComponent],
  imports: [CurrencyPipe]
})
export class ReportsModule {}
```

Both configurations can support the currency formatting
example.

Pipe behavior will be studied separately in its
corresponding roadmap section.

---

## 6. Exposing components from an NgModule

Declaring a component establishes ownership.

Exporting a component makes it available to consumers
of the NgModule.

```typescript
@NgModule({
  declarations: [
    RevenueDetailsComponent,
    ReportSummaryComponent
  ],
  imports: [CommonModule],
  exports: [ReportSummaryComponent]
})
export class ReportsModule {}
```

This configuration creates two different visibility levels.

### Public component

ReportSummaryComponent is exported.

Other modules importing ReportsModule can use:

```html
<app-report-summary />
```

### Internal component

RevenueDetailsComponent is declared but not exported.

It can be used by ReportSummaryComponent, but consumers
of ReportsModule cannot directly reference its selector.

This is useful when a module contains implementation details
that other application areas do not need to know about.

---

## 7. Integrating the module

An NgModule does not automatically become part of the
application simply because its TypeScript file exists.

It must be connected to an appropriate consumer.

### Integration into another NgModule

```typescript
@NgModule({
  declarations: [DashboardComponent],
  imports: [ReportsModule]
})
export class DashboardModule {}
```

DashboardComponent can now reference the component
exported by ReportsModule.

```html
<h1>Management dashboard</h1>

<app-report-summary />
```

### Complete relationship

    DashboardModule
          |
          | imports
          v
    ReportsModule
          |
          | exports
          v
    ReportSummaryComponent
          |
          | internally uses
          v
    RevenueDetailsComponent

This illustrates how Angular establishes template
dependencies between different modules.

---

## 8. Integrating with a standalone component

A standalone component can consume an existing NgModule
without belonging to another NgModule.

```typescript
@Component({
  selector: 'app-management-dashboard',
  standalone: true,
  imports: [ReportsModule],
  template: `
    <h1>Management dashboard</h1>

    <app-report-summary />
  `
})
export class ManagementDashboardComponent {}
```

In this configuration, ManagementDashboardComponent imports
ReportsModule directly.

It can use ReportSummaryComponent because that component
is exported by ReportsModule.

This approach is particularly useful when a modern standalone
application needs to reuse functionality from an existing
NgModule-based library or application.

---

## 9. Including standalone components in an NgModule

NgModules can also consume standalone components.

Suppose a cybersecurity application already contains
the following standalone component:

```typescript
@Component({
  selector: 'app-security-status',
  standalone: true,
  template: '<p>Security status: Operational</p>'
})
export class SecurityStatusComponent {}
```

An existing NgModule can incorporate this component
through its imports array.

```typescript
@NgModule({
  imports: [SecurityStatusComponent]
})
export class SecurityModule {}
```

If SecurityModule also needs to expose SecurityStatusComponent
to its consumers, it can re-export it.

```typescript
@NgModule({
  imports: [SecurityStatusComponent],
  exports: [SecurityStatusComponent]
})
export class SecurityModule {}
```

The standalone component must not be placed in declarations.

The correct property depends on whether the component
is standalone.

| Component configuration | NgModule configuration |
| --- | --- |
| standalone: false | declarations |
| standalone: true | imports |

A non-standalone component belonging to another module
is consumed by importing the module that exports it.

---

## 10. Registering a service when creating a module

An NgModule can also configure injectable dependencies.

Consider a logistics application containing a service
that provides shipment information.

```typescript
@Injectable()
export class ShipmentService {
  getStatus(): string {
    return 'In transit';
  }
}
```

To register the service explicitly:

```typescript
@NgModule({
  declarations: [ShipmentSummaryComponent],
  providers: [ShipmentService],
  exports: [ShipmentSummaryComponent]
})
export class ShipmentsModule {}
```

The service is registered through providers because it
is a dependency rather than a template element.

ShipmentSummaryComponent can request the service using
Angular's dependency injection mechanism.

```typescript
private readonly shipmentService = inject(ShipmentService);
```

It is not necessary to place ShipmentService in exports.

Exports and providers have different responsibilities.

This example demonstrates module configuration only.
Service lifetimes and injector hierarchy will be studied
separately.

---

## 11. Creating modules with Angular CLI

Angular CLI provides a command for generating NgModules
inside an existing Angular workspace.

The general syntax is:

```bash
ng generate module <module-name>
```

The shorter equivalent is:

```bash
ng g m <module-name>
```

Both commands generate an NgModule definition.

For example:

```bash
ng generate module reports
```

Depending on the Angular CLI version and project
configuration, the generated filename can differ.

A contemporary CLI may generate:

    src/app/reports/reports-module.ts

The traditional naming convention commonly used in
existing applications is:

    src/app/reports/reports.module.ts

To explicitly request the dot separator in current
Angular CLI versions:

```bash
ng generate module reports --type-separator=.
```

This controls the generated filename convention.

### Important

These commands require an existing Angular workspace
with Angular CLI available.

They are documented here for theoretical study.

Do not execute them inside this documentation-only
repository.

---

## 12. Module generation options

Several options control how the Angular CLI generates
an NgModule.

### --flat

```bash
ng generate module reports --flat
```

Creates the module file at the target location without
creating an additional reports directory.

This option changes file organization rather than
Angular's runtime behavior.

### --type-separator

```bash
ng generate module reports --type-separator=.
```

Configures the separator preceding the module type
in the filename.

The resulting filename follows the reports.module.ts
convention.

### --module

```bash
ng generate module reports --module=app
```

In an appropriate existing module-based application,
this option identifies the existing NgModule that
should import the generated module.

The specified module must exist and be resolvable
by Angular CLI.

This option is not appropriate if the application
does not have the referenced NgModule.

### --project

```bash
ng generate module reports --project=admin-portal
```

Identifies the Angular workspace project where
the module should be generated.

This is useful in workspaces containing multiple
applications or libraries.

### --dry-run

```bash
ng generate module reports --dry-run
```

Previews the files that the CLI would create or modify
without writing those changes.

Even a dry run requires a valid Angular workspace.

### Other options

Angular CLI also provides routing-related module
generation options.

Those options will be studied when covering the
corresponding roadmap topics.

---

## 13. Generating components for an existing NgModule

Modern Angular CLI generates standalone components
by default.

Therefore, when generating a component intended to
belong to an NgModule, specify:

```bash
ng generate component reports/report-summary \
  --standalone=false
```

Angular CLI can attempt to locate the nearest NgModule
based on the component's target location.

When several modules exist, the desired module can
be specified explicitly.

Assuming reports.module.ts already exists:

```bash
ng generate component reports/report-summary \
  --standalone=false \
  --module=reports.module.ts
```

The relevant schematic adds the non-standalone
component to the module's declarations.

The module must be discoverable from the selected
component location.

To export the generated component as well:

```bash
ng generate component reports/report-summary \
  --standalone=false \
  --module=reports.module.ts \
  --export
```

These options have separate purposes.

| Option | Purpose |
| --- | --- |
| --standalone=false | Generates a component intended to belong to an NgModule |
| --module | Selects the NgModule that owns the new component |
| --export | Exposes the component through the NgModule's exports |

The generated result should always be reviewed before
committing it to a repository.

---

## 14. Manual creation vs CLI generation

| Manual creation | CLI generation |
| --- | --- |
| Developer creates the files | CLI creates the files |
| Metadata is configured manually | Some metadata is configured automatically |
| Useful for understanding the mechanism | Useful for consistent development workflows |
| Does not require executing a generator | Requires an Angular workspace and CLI |

Neither approach produces an inherently better
NgModule.

The difference is how the necessary source code
and metadata are created.

Understanding manual creation makes it easier to:

- Review generated code.
- Diagnose incorrectly configured modules.
- Resolve missing declarations.
- Understand module relationships.
- Maintain older Angular applications.

---

## 15. Recommended file organization

In an existing module-based application, related
source files could be organized as follows:

    src/app/
    |
    |-- reports/
    |   |-- reports.module.ts
    |   |
    |   |-- report-summary/
    |   |   |-- report-summary.component.ts
    |   |   |-- report-summary.component.html
    |   |   |-- report-summary.component.css
    |   |
    |   |-- revenue-details/
    |       |-- revenue-details.component.ts
    |       |-- revenue-details.component.html
    |       |-- revenue-details.component.css
    |
    |-- app.module.ts
    |-- app.component.ts

The exact structure depends on project conventions
and the Angular CLI naming configuration.

An NgModule does not determine how files must be
organized on disk.

Placing a component inside a directory named reports
does not automatically make it belong to ReportsModule.

Angular ownership is determined by declarations,
not by the physical folder location.

---

## 16. Common mistakes

### Mistake 1: Forgetting @NgModule

Creating an ordinary class does not create an Angular module.

```typescript
// export class ReportsModule {}
```

The class must be decorated with @NgModule.

### Mistake 2: Forgetting standalone: false

Angular components are standalone by default in modern
Angular versions.

A component intended for declarations must explicitly
disable standalone behavior.

### Mistake 3: Forgetting to declare the component

Creating the component file is not sufficient.

The owning NgModule must include the component in its
declarations array.

### Mistake 4: Forgetting to export a component

A component can work inside its own module but remain
unavailable to external consumers.

Add it to exports when other modules need to use it
directly.

### Mistake 5: Forgetting to import the module

Exporting a component does not make it globally
available to every template in the application.

The consumer must import the corresponding NgModule.

### Mistake 6: Adding services to declarations

Services are injectable dependencies.

Register them through an appropriate provider
configuration instead.

### Mistake 7: Assuming folder structure establishes ownership

Angular does not automatically associate components
with NgModules based on their directories.

The framework uses metadata to determine ownership
and template visibility.

### Mistake 8: Suppressing template errors

When Angular cannot recognize a component selector,
verify declarations, imports and exports.

Do not disable template validation as a substitute
for correcting module configuration.

---

## 17. Module creation checklist

When creating an NgModule for an existing application,
verify the following:

- Does the class have the @NgModule decorator?
- Are non-standalone declarables correctly declared?
- Do those declarables have standalone: false?
- Are required external template dependencies imported?
- Are standalone elements imported rather than declared?
- Are only the necessary public template elements exported?
- Are injectable dependencies registered appropriately?
- Is the NgModule connected to the appropriate consumer?
- Does the configuration follow the project's naming
  conventions?

Not every module requires every metadata property.

Add configuration according to its actual responsibilities.

---

## 18. Key takeaways

Creating an NgModule means defining Angular metadata
that establishes ownership, template dependencies,
public template visibility and dependency configuration.

A component's file location does not determine its
module ownership.

Manual creation and Angular CLI generation produce
the same framework-level concept.

The CLI automates repetitive file creation and
configuration, but developers remain responsible
for understanding and validating the result.

Standalone components are the preferred approach
for new Angular development.

NgModule creation remains a valuable skill when
working with existing enterprise Angular applications.
