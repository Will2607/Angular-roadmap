
// ======================================================
// 03.01. Module Architecture
// ======================================================
//
// Examples targeting modern Angular.
//
// These examples demonstrate:
//
// - NgModule ownership.
// - Template visibility.
// - Module imports and exports.
// - Dependency registration.
// - Root module architecture.
// - Standalone interoperability.
//
// No application is bootstrapped by this file.
//
// ======================================================

import {
    Component,
    NgModule,
    Injectable,
    inject,
  } from '@angular/core';
  
  import { BrowserModule } from '@angular/platform-browser';
  
  
  // ======================================================
  // 1. Basic NgModule Architecture
  // Domain: Healthcare
  // ======================================================
  
  @Component({
    selector: 'app-patient-summary',
    standalone: false,
    template: `
      <h2>Patient summary</h2>
  
      <p>Patient: Olivia Thompson</p>
      <p>Appointment status: Confirmed</p>
    `,
  })
  export class PatientSummaryComponent {}
  
  
  // This component belongs to the same NgModule as
  // PatientSummaryComponent.
  //
  // It can use the patient summary selector without
  // importing the component individually.
  
  @Component({
    selector: 'app-appointment-details',
    standalone: false,
    template: `
      <section>
        <h1>Appointment details</h1>
  
        <app-patient-summary />
  
        <p>Department: Cardiology</p>
      </section>
    `,
  })
  export class AppointmentDetailsComponent {}
  
  
  @NgModule({
    declarations: [
      PatientSummaryComponent,
      AppointmentDetailsComponent,
    ],
    exports: [
      AppointmentDetailsComponent,
    ],
  })
  export class AppointmentsModule {}
  
  
  // Architectural explanation:
  //
  // AppointmentsModule
  // |
  // |-- PatientSummaryComponent
  // |-- AppointmentDetailsComponent
  //
  // Both components belong to the same template scope.
  //
  // AppointmentDetailsComponent is exported.
  // PatientSummaryComponent remains internal.
  //
  // A consumer importing AppointmentsModule can use
  // <app-appointment-details /> directly.
  //
  // The appointment component can still display its
  // internal patient summary.
  
  
  // ======================================================
  // 2. Public and Internal Module Components
  // Domain: Reusable enterprise UI
  // ======================================================
  
  // This component is an internal implementation detail.
  
  @Component({
    selector: 'app-status-icon',
    standalone: false,
    template: `
      <span aria-hidden="true">●</span>
    `,
  })
  export class StatusIconComponent {}
  
  
  // This component is part of the public template API.
  
  @Component({
    selector: 'app-status-badge',
    standalone: false,
    template: `
      <span>
        <app-status-icon />
  
        Operational
      </span>
    `,
  })
  export class StatusBadgeComponent {}
  
  
  @NgModule({
    declarations: [
      StatusIconComponent,
      StatusBadgeComponent,
    ],
    exports: [
      StatusBadgeComponent,
    ],
  })
  export class SharedUiModule {}
  
  
  // Architecture:
  //
  // SharedUiModule
  // |
  // |-- StatusIconComponent    -> Internal
  // |-- StatusBadgeComponent   -> Public
  //
  // Other modules can use StatusBadgeComponent after
  // importing SharedUiModule.
  //
  // They cannot directly use StatusIconComponent in their
  // templates because it was not exported.
  //
  // This restriction concerns Angular template visibility,
  // not TypeScript visibility or application security.
  
  
  // ======================================================
  // 3. Importing Another NgModule
  // Domain: Infrastructure monitoring
  // ======================================================
  
  @Component({
    selector: 'app-infrastructure-dashboard',
    standalone: false,
    template: `
      <h2>Infrastructure dashboard</h2>
  
      <p>Platform availability:</p>
  
      <app-status-badge />
    `,
  })
  export class InfrastructureDashboardComponent {}
  
  
  @NgModule({
    declarations: [
      InfrastructureDashboardComponent,
    ],
    imports: [
      SharedUiModule,
    ],
    exports: [
      InfrastructureDashboardComponent,
    ],
  })
  export class InfrastructureModule {}
  
  
  // Explanation:
  //
  // InfrastructureModule imports SharedUiModule.
  //
  // Therefore, InfrastructureDashboardComponent can use
  // the exported StatusBadgeComponent.
  //
  // It cannot directly reference StatusIconComponent,
  // because SharedUiModule does not export that component.
  //
  // Incorrect template:
  //
  // <app-status-icon />
  //
  // Correct template:
  //
  // <app-status-badge />
  
  
  // ======================================================
  // 4. Imports Do Not Automatically Become Exports
  // ======================================================
  
  @Component({
    selector: 'app-operations-shell',
    standalone: false,
    template: `
      <h1>Platform operations</h1>
  
      <app-infrastructure-dashboard />
    `,
  })
  export class OperationsShellComponent {}
  
  
  @NgModule({
    declarations: [
      OperationsShellComponent,
    ],
    imports: [
      InfrastructureModule,
    ],
    exports: [
      OperationsShellComponent,
    ],
  })
  export class OperationsModule {}
  
  
  // Module dependency chain:
  //
  // OperationsModule
  //       |
  //       | imports
  //       v
  // InfrastructureModule
  //       |
  //       | imports
  //       v
  // SharedUiModule
  //
  // OperationsShellComponent can use:
  //
  // <app-infrastructure-dashboard />
  //
  // It cannot directly use:
  //
  // <app-status-badge />
  //
  // InfrastructureModule imports SharedUiModule but
  // does not re-export it.
  //
  // OperationsModule would need to import SharedUiModule
  // directly, or receive its public template elements
  // through an explicit re-export.
  
  
  // ======================================================
  // 5. Module Providers
  // Domain: Digital payments
  // ======================================================
  
  type PaymentStatus =
    | 'Pending'
    | 'Processing'
    | 'Approved';
  
  
  // This service represents a small simulated source
  // of payment information.
  //
  // No real payment operation or network request occurs.
  
  @Injectable()
  export class PaymentStatusService {
    getStatus(): PaymentStatus {
      return 'Approved';
    }
  }
  
  
  @Component({
    selector: 'app-payment-summary',
    standalone: false,
    template: `
      <h2>Payment summary</h2>
  
      <p>Status: {{ status }}</p>
    `,
  })
  export class PaymentSummaryComponent {
    private readonly paymentStatusService =
      inject(PaymentStatusService);
  
    readonly status =
      this.paymentStatusService.getStatus();
  }
  
  
  @NgModule({
    declarations: [
      PaymentSummaryComponent,
    ],
    providers: [
      PaymentStatusService,
    ],
    exports: [
      PaymentSummaryComponent,
    ],
  })
  export class PaymentsModule {}
  
  
  // Explanation:
  //
  // PaymentSummaryComponent is a template element.
  //
  // PaymentStatusService is an injectable dependency.
  //
  // They participate in different Angular mechanisms.
  //
  // declarations:
  //   Associates PaymentSummaryComponent with the module.
  //
  // providers:
  //   Registers PaymentStatusService for dependency
  //   resolution through the relevant injector.
  //
  // exports:
  //   Exposes PaymentSummaryComponent to consumers.
  //
  // The service does not require an entry in exports.
  //
  // Expected displayed content:
  //
  // Payment summary
  // Status: Approved
  //
  // Note:
  //
  // This registration is not necessarily private to
  // PaymentsModule. The lifetime and visibility of service
  // instances depend on Angular's injector configuration.
  
  
  // ======================================================
  // 6. Root NgModule Architecture
  // Domain: Financial platform
  // ======================================================
  
  @Component({
    selector: 'app-root',
    standalone: false,
    template: `
      <h1>Financial platform</h1>
  
      <app-payment-summary />
  
      <app-operations-shell />
    `,
  })
  export class AppComponent {}
  
  
  @NgModule({
    declarations: [
      AppComponent,
    ],
    imports: [
      BrowserModule,
      PaymentsModule,
      OperationsModule,
    ],
    bootstrap: [
      AppComponent,
    ],
  })
  export class AppModule {}
  
  
  // Architectural overview:
  //
  // AppModule
  // |
  // |-- BrowserModule
  // |
  // |-- AppComponent
  // |
  // |-- PaymentsModule
  // |   |
  // |   |-- PaymentSummaryComponent
  // |   |-- PaymentStatusService
  // |
  // |-- OperationsModule
  //     |
  //     |-- OperationsShellComponent
  //     |
  //     |-- InfrastructureModule
  //         |
  //         |-- InfrastructureDashboardComponent
  //         |
  //         |-- SharedUiModule
  //             |
  //             |-- StatusBadgeComponent
  //             |-- StatusIconComponent
  //
  // AppModule connects different application areas.
  //
  // AppComponent can use the components exported by
  // PaymentsModule and OperationsModule.
  //
  // The root component does not need direct knowledge
  // of all the internal components.
  
  // ----------------------------------------------
  // Traditional application bootstrap
  // ----------------------------------------------
  //
  // In a real module-based application's entry file:
  //
  // import { platformBrowser } from
  //   '@angular/platform-browser';
  //
  // import { AppModule } from './app.module';
  //
  // platformBrowser()
  //   .bootstrapModule(AppModule)
  //   .catch((error: unknown) => console.error(error));
  //
  // This code is intentionally commented because this
  // repository is educational and does not contain an
  // executable Angular application.
  
  
  // ======================================================
  // 7. NgModule Consuming a Standalone Component
  // Domain: Cybersecurity
  // ======================================================
  
  @Component({
    selector: 'app-security-indicator',
    standalone: true,
    template: `
      <p>Security monitoring: Active</p>
    `,
  })
  export class SecurityIndicatorComponent {}
  
  
  @Component({
    selector: 'app-security-dashboard',
    standalone: false,
    template: `
      <h2>Security dashboard</h2>
  
      <app-security-indicator />
    `,
  })
  export class SecurityDashboardComponent {}
  
  
  @NgModule({
    declarations: [
      SecurityDashboardComponent,
    ],
    imports: [
      SecurityIndicatorComponent,
    ],
    exports: [
      SecurityDashboardComponent,
    ],
  })
  export class SecurityModule {}
  
  
  // Explanation:
  //
  // SecurityIndicatorComponent is standalone.
  //
  // It belongs in imports, not declarations.
  //
  // SecurityDashboardComponent is non-standalone.
  //
  // It belongs in declarations.
  //
  // This demonstrates how an existing module-based
  // application can consume a modern standalone component.
  
  
  // ======================================================
  // 8. Standalone Component Consuming an NgModule
  // Domain: Customer support
  // ======================================================
  
  @Component({
    selector: 'app-support-dashboard',
    standalone: true,
    imports: [
      PaymentsModule,
    ],
    template: `
      <h1>Customer support</h1>
  
      <section>
        <h2>Customer payment information</h2>
  
        <app-payment-summary />
      </section>
    `,
  })
  export class SupportDashboardComponent {}
  
  
  // Explanation:
  //
  // SupportDashboardComponent does not belong to an
  // NgModule.
  //
  // Its imports array references PaymentsModule.
  //
  // PaymentsModule exports PaymentSummaryComponent.
  //
  // Consequently, the standalone dashboard can use:
  //
  // <app-payment-summary />
  //
  // The existing component does not need to be converted
  // to standalone before being reused.
  //
  // This is useful during incremental migrations of
  // existing Angular applications.
  
  
  // ======================================================
  // 9. Fully Standalone Architecture
  // Domain: Logistics
  // ======================================================
  
  @Component({
    selector: 'app-shipment-summary',
    standalone: true,
    template: `
      <h2>Shipment summary</h2>
  
      <p>Tracking number: SHP-001</p>
      <p>Destination: London</p>
      <p>Status: In transit</p>
    `,
  })
  export class ShipmentSummaryComponent {}
  
  
  @Component({
    selector: 'app-logistics-dashboard',
    standalone: true,
    imports: [
      ShipmentSummaryComponent,
    ],
    template: `
      <h1>Logistics dashboard</h1>
  
      <app-shipment-summary />
    `,
  })
  export class LogisticsDashboardComponent {}
  
  
  // Architecture:
  //
  // LogisticsDashboardComponent
  //             |
  //             | imports
  //             v
  // ShipmentSummaryComponent
  //
  // There is no NgModule between these components.
  //
  // Their relationship is established directly through
  // standalone component metadata.
  
  // ----------------------------------------------
  // Standalone application bootstrap
  // ----------------------------------------------
  //
  // In a real standalone application's entry file:
  //
  // import { bootstrapApplication } from
  //   '@angular/platform-browser';
  //
  // bootstrapApplication(LogisticsDashboardComponent)
  //   .catch((error: unknown) => console.error(error));
  //
  // No AppModule is required.
  //
  // This alternative is also intentionally commented.
  
  
  // ======================================================
  // 10. Common Architecture Errors
  // ======================================================
  
  // ERROR 1:
  // Declaring a standalone component in an NgModule.
  //
  // @NgModule({
  //   declarations: [SecurityIndicatorComponent]
  // })
  // export class InvalidStandaloneDeclarationModule {}
  //
  // Reason:
  //
  // SecurityIndicatorComponent is standalone and must
  // be imported instead of declared.
  
  
  // ERROR 2:
  // Declaring a non-standalone component twice.
  //
  // @NgModule({
  //   declarations: [PatientSummaryComponent]
  // })
  // export class DuplicateDeclarationModule {}
  //
  // Reason:
  //
  // PatientSummaryComponent already belongs to
  // AppointmentsModule.
  
  
  // ERROR 3:
  // Directly importing a non-standalone component.
  //
  // @NgModule({
  //   imports: [PaymentSummaryComponent]
  // })
  // export class InvalidTemplateImportModule {}
  //
  // Reason:
  //
  // PaymentSummaryComponent is not standalone.
  //
  // The correct dependency is PaymentsModule, which
  // declares and exports the component.
  
  
  // ERROR 4:
  // Declaring a service as a template element.
  //
  // @NgModule({
  //   declarations: [PaymentStatusService]
  // })
  // export class InvalidServiceDeclarationModule {}
  //
  // Reason:
  //
  // A service is not a component, directive or pipe.
  //
  // Use providers for explicit service registration.
  
  
  // ERROR 5:
  // Attempting to expose an injectable dependency
  // through the NgModule's template exports.
  //
  // @NgModule({
  //   exports: [PaymentStatusService]
  // })
  // export class InvalidServiceExportModule {}
  //
  // Reason:
  //
  // NgModule exports configure template visibility.
  //
  // Dependency availability is handled through providers
  // and Angular's injector hierarchy.
  
  
  // ======================================================
  // Key takeaways
  // ======================================================
  //
  // declarations:
  //   Ownership of non-standalone template elements.
  //
  // imports:
  //   Access to external template dependencies.
  //
  // exports:
  //   Public template API for consumers.
  //
  // providers:
  //   Dependency injection configuration.
  //
  // bootstrap:
  //   Initial component configuration for a bootstrapped
  //   NgModule.
  //
  // Modern Angular supports both architectural styles,
  // but standalone components are recommended for new
  // development.
  //
  // ======================================================
  