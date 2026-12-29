
// ======================================================
// 03.02. Creating Modules
// ======================================================
//
// Educational examples for modern Angular.
//
// Each example illustrates a different aspect of
// NgModule creation and configuration.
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
  
  import { CommonModule } from '@angular/common';
  
  
  // ======================================================
  // 1. Creating an Empty NgModule
  // ======================================================
  
  @NgModule({})
  export class EmptyModule {}
  
  
  // This is the minimum valid NgModule definition.
  //
  // The decorator identifies the class as an Angular
  // module.
  //
  // The module does not currently declare components,
  // import dependencies or register providers.
  
  
  // ======================================================
  // 2. Creating a Module with a Component
  // Domain: Healthcare
  // ======================================================
  
  @Component({
    selector: 'app-patient-record',
    standalone: false,
    template: `
      <h2>Patient record</h2>
  
      <p>Patient: Thomas Bennett</p>
      <p>Record status: Active</p>
    `,
  })
  export class PatientRecordComponent {}
  
  
  @NgModule({
    declarations: [
      PatientRecordComponent,
    ],
  })
  export class PatientRecordsModule {}
  
  
  // Explanation:
  //
  // Step 1: Define a non-standalone component.
  //
  // Step 2: Create an NgModule.
  //
  // Step 3: Add the component to declarations.
  //
  // PatientRecordsModule now owns PatientRecordComponent.
  //
  // However, the component is not exported, so an external
  // consumer cannot directly use its selector.
  
  
  // ======================================================
  // 3. Creating a Module with Multiple Components
  // Domain: Financial analytics
  // ======================================================
  
  // Internal component used to display revenue details.
  
  @Component({
    selector: 'app-revenue-details',
    standalone: false,
    template: `
      <p>Revenue: {{ revenue | currency:'USD' }}</p>
      <p>Expenses: {{ expenses | currency:'USD' }}</p>
    `,
  })
  export class RevenueDetailsComponent {
    readonly revenue = 25000;
    readonly expenses = 12000;
  }
  
  
  // Public component that composes the financial report.
  
  @Component({
    selector: 'app-report-summary',
    standalone: false,
    template: `
      <section>
        <h2>Financial report</h2>
  
        <app-revenue-details />
      </section>
    `,
  })
  export class ReportSummaryComponent {}
  
  
  // Create the module and configure its components.
  
  @NgModule({
    declarations: [
      RevenueDetailsComponent,
      ReportSummaryComponent,
    ],
    imports: [
      CommonModule,
    ],
    exports: [
      ReportSummaryComponent,
    ],
  })
  export class ReportsModule {}
  
  
  // Configuration explanation:
  //
  // declarations:
  //
  // Both components belong to ReportsModule.
  //
  // ReportSummaryComponent can reference
  // RevenueDetailsComponent in its template.
  //
  // imports:
  //
  // CommonModule makes common Angular template
  // functionality available, including CurrencyPipe.
  //
  // exports:
  //
  // Only ReportSummaryComponent is exposed to consumers.
  //
  // Expected rendered content with an en-US locale:
  //
  // Financial report
  // Revenue: $25,000.00
  // Expenses: $12,000.00
  //
  // Angular also supports importing CurrencyPipe directly
  // instead of CommonModule when no other exports from
  // CommonModule are needed.
  
  
  // ======================================================
  // 4. Consuming the Created Module
  // Domain: Enterprise management software
  // ======================================================
  
  @Component({
    selector: 'app-management-dashboard',
    standalone: false,
    template: `
      <h1>Management dashboard</h1>
  
      <app-report-summary />
    `,
  })
  export class ManagementDashboardComponent {}
  
  
  @NgModule({
    declarations: [
      ManagementDashboardComponent,
    ],
    imports: [
      ReportsModule,
    ],
    exports: [
      ManagementDashboardComponent,
    ],
  })
  export class ManagementDashboardModule {}
  
  
  // Explanation:
  //
  // ManagementDashboardModule imports ReportsModule.
  //
  // ReportsModule exports ReportSummaryComponent.
  //
  // Consequently, ManagementDashboardComponent can
  // use the report summary selector.
  //
  // Notice that the dashboard does not directly
  // declare ReportSummaryComponent.
  //
  // That component already belongs to ReportsModule.
  //
  // Incorrect template inside ManagementDashboardComponent:
  //
  // <app-revenue-details />
  //
  // RevenueDetailsComponent is an internal component
  // of ReportsModule and is not exported.
  
  
  // ======================================================
  // 5. Importing an NgModule into a Standalone Component
  // Domain: Business intelligence
  // ======================================================
  
  @Component({
    selector: 'app-executive-dashboard',
    standalone: true,
    imports: [
      ReportsModule,
    ],
    template: `
      <h1>Executive dashboard</h1>
  
      <app-report-summary />
    `,
  })
  export class ExecutiveDashboardComponent {}
  
  
  // Explanation:
  //
  // ExecutiveDashboardComponent is standalone.
  //
  // It does not need an owning NgModule.
  //
  // It can import ReportsModule directly and consume
  // its exported components.
  //
  // This is useful when introducing standalone components
  // into an existing module-based application.
  //
  // Expected structure:
  //
  // ExecutiveDashboardComponent
  //           |
  //           | imports
  //           v
  //     ReportsModule
  //           |
  //           | exports
  //           v
  //     ReportSummaryComponent
  
  
  // ======================================================
  // 6. Importing a Standalone Component into an NgModule
  // Domain: Cybersecurity
  // ======================================================
  
  @Component({
    selector: 'app-threat-indicator',
    standalone: true,
    template: `
      <p>Active security threats: {{ activeThreats }}</p>
    `,
  })
  export class ThreatIndicatorComponent {
    readonly activeThreats = 0;
  }
  
  
  // This component belongs to an NgModule.
  
  @Component({
    selector: 'app-security-overview',
    standalone: false,
    template: `
      <h2>Security overview</h2>
  
      <app-threat-indicator />
    `,
  })
  export class SecurityOverviewComponent {}
  
  
  @NgModule({
    declarations: [
      SecurityOverviewComponent,
    ],
    imports: [
      ThreatIndicatorComponent,
    ],
    exports: [
      SecurityOverviewComponent,
    ],
  })
  export class SecurityOverviewModule {}
  
  
  // Explanation:
  //
  // SecurityOverviewComponent:
  //
  // Non-standalone component.
  // Added to declarations.
  //
  // ThreatIndicatorComponent:
  //
  // Standalone component.
  // Added to imports.
  //
  // Angular establishes the relationship correctly
  // without changing the standalone component into
  // a non-standalone component.
  
  
  // ======================================================
  // 7. Re-exporting a Standalone Component
  // Domain: SaaS platforms
  // ======================================================
  
  @Component({
    selector: 'app-platform-status',
    standalone: true,
    template: `
      <span>Platform status: Operational</span>
    `,
  })
  export class PlatformStatusComponent {}
  
  
  @NgModule({
    imports: [
      PlatformStatusComponent,
    ],
    exports: [
      PlatformStatusComponent,
    ],
  })
  export class PlatformStatusModule {}
  
  
  // This NgModule acts as a compatibility layer.
  //
  // It exposes an existing standalone component
  // through an NgModule API.
  //
  // A legacy consumer can import PlatformStatusModule.
  //
  // A standalone consumer could instead import
  // PlatformStatusComponent directly.
  //
  // This pattern may be useful for compatibility.
  // It is not necessary to wrap every standalone
  // component in an NgModule.
  
  
  // ======================================================
  // 8. Creating a Module with Providers
  // Domain: Logistics
  // ======================================================
  
  type ShipmentStatus =
    | 'Pending'
    | 'In transit'
    | 'Delivered';
  
  interface Shipment {
    trackingNumber: string;
    destination: string;
    status: ShipmentStatus;
  }
  
  
  // Simulated shipment information provider.
  
  @Injectable()
  export class ShipmentService {
    getShipment(): Shipment {
      return {
        trackingNumber: 'SHP-2026-001',
        destination: 'Manchester',
        status: 'In transit',
      };
    }
  }
  
  
  @Component({
    selector: 'app-shipment-summary',
    standalone: false,
    template: `
      <section>
        <h2>Shipment summary</h2>
  
        <p>Tracking: {{ shipment.trackingNumber }}</p>
        <p>Destination: {{ shipment.destination }}</p>
        <p>Status: {{ shipment.status }}</p>
      </section>
    `,
  })
  export class ShipmentSummaryComponent {
    private readonly shipmentService =
      inject(ShipmentService);
  
    readonly shipment =
      this.shipmentService.getShipment();
  }
  
  
  @NgModule({
    declarations: [
      ShipmentSummaryComponent,
    ],
    providers: [
      ShipmentService,
    ],
    exports: [
      ShipmentSummaryComponent,
    ],
  })
  export class ShipmentsModule {}
  
  
  // Explanation:
  //
  // declarations:
  //
  // Associates ShipmentSummaryComponent with
  // ShipmentsModule.
  //
  // providers:
  //
  // Registers ShipmentService with Angular's
  // dependency injection configuration.
  //
  // exports:
  //
  // Makes ShipmentSummaryComponent available
  // to consumers of ShipmentsModule.
  //
  // Expected rendered content:
  //
  // Shipment summary
  // Tracking: SHP-2026-001
  // Destination: Manchester
  // Status: In transit
  //
  // The example contains simulated data.
  //
  // No network requests or external tracking services
  // are involved.
  
  
  // ======================================================
  // 9. Creating a Module that Re-exports Another Module
  // Domain: Enterprise reporting
  // ======================================================
  
  @NgModule({
    imports: [
      ReportsModule,
    ],
    exports: [
      ReportsModule,
    ],
  })
  export class ReportingIntegrationModule {}
  
  
  // ReportingIntegrationModule imports and re-exports
  // ReportsModule.
  //
  // A consumer importing ReportingIntegrationModule
  // can access the public template elements exported
  // by ReportsModule.
  //
  // ReportSummaryComponent becomes available.
  //
  // RevenueDetailsComponent remains internal because
  // it was not exported by ReportsModule.
  
  
  // ======================================================
  // 10. Incorrect Module Configurations
  // ======================================================
  
  
  // ------------------------------------------------------
  // Error 1: Declaring a standalone component
  // ------------------------------------------------------
  
  // @NgModule({
  //   declarations: [
  //     ThreatIndicatorComponent,
  //   ],
  // })
  // export class InvalidStandaloneModule {}
  
  
  // Reason:
  //
  // ThreatIndicatorComponent is standalone.
  //
  // It belongs in imports, not declarations.
  
  
  // ------------------------------------------------------
  // Error 2: Declaring a component more than once
  // ------------------------------------------------------
  
  // @NgModule({
  //   declarations: [
  //     ReportSummaryComponent,
  //   ],
  // })
  // export class DuplicateReportsModule {}
  
  
  // Reason:
  //
  // ReportSummaryComponent already belongs to ReportsModule.
  //
  // Other modules must import ReportsModule instead.
  
  
  // ------------------------------------------------------
  // Error 3: Exporting an undeclared component
  // ------------------------------------------------------
  
  // @NgModule({
  //   exports: [
  //     PatientRecordComponent,
  //   ],
  // })
  // export class InvalidPatientExportModule {}
  
  
  // Reason:
  //
  // PatientRecordComponent is neither declared in this
  // module nor available through its imports.
  //
  // It belongs to PatientRecordsModule.
  //
  // PatientRecordsModule would first need to expose
  // PatientRecordComponent.
  
  
  // ------------------------------------------------------
  // Error 4: Importing a non-standalone component
  // ------------------------------------------------------
  
  // @NgModule({
  //   imports: [
  //     ReportSummaryComponent,
  //   ],
  // })
  // export class InvalidReportImportModule {}
  
  
  // Reason:
  //
  // ReportSummaryComponent is non-standalone.
  //
  // The correct import is ReportsModule.
  
  
  // ------------------------------------------------------
  // Error 5: Declaring a service
  // ------------------------------------------------------
  
  // @NgModule({
  //   declarations: [
  //     ShipmentService,
  //   ],
  // })
  // export class InvalidShipmentModule {}
  
  
  // Reason:
  //
  // ShipmentService is an injectable dependency,
  // not an Angular template element.
  //
  // Register it through providers.
  
  
  // ======================================================
  // 11. Angular CLI Reference
  // ======================================================
  //
  // These commands are documentation examples only.
  //
  // They require an existing Angular workspace and
  // should not be executed in this theoretical repository.
  
  
  // Create an NgModule:
  //
  // ng generate module reports
  //
  // Short equivalent:
  //
  // ng g m reports
  
  
  // Create a module using the traditional dot separator:
  //
  // ng generate module reports --type-separator=.
  
  
  // Create a module without an additional directory:
  //
  // ng generate module reports --flat
  
  
  // Preview module generation:
  //
  // ng generate module reports --dry-run
  
  
  // Generate a non-standalone component for an
  // existing reports.module.ts:
  //
  // ng generate component reports/report-summary \
  //   --standalone=false \
  //   --module=reports.module.ts
  
  
  // Generate and expose the component:
  //
  // ng generate component reports/report-summary \
  //   --standalone=false \
  //   --module=reports.module.ts \
  //   --export
  
  
  // ======================================================
  // Key takeaways
  // ======================================================
  //
  // 1. An NgModule requires the @NgModule decorator.
  //
  // 2. Non-standalone components belong in declarations.
  //
  // 3. Standalone elements and other NgModules belong
  //    in imports when they are needed as dependencies.
  //
  // 4. Exports establish the public template interface.
  //
  // 5. Providers configure injectable dependencies.
  //
  // 6. Creating an NgModule does not automatically
  //    connect it to the application.
  //
  // 7. File and directory names do not determine Angular
  //    module ownership.
  //
  // 8. Angular CLI automates source code generation.
  //
  // 9. Standalone components remain the recommended
  //    approach for new Angular development.
  //
  // ======================================================
  