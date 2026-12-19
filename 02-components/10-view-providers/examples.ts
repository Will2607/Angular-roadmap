// ============================================================
// ANGULAR COMPONENT VIEW PROVIDERS
// Educational examples using modern Angular.
// ============================================================

import {
    Component,
    Injectable,
    InjectionToken,
    inject
  } from '@angular/core';
  
  // ============================================================
  // EXAMPLE 1: CONTENT PROJECTION
  // Domain: E-commerce
  // ============================================================
  
  @Component({
    selector: 'commerce-product-card',
  
    template: `
      <section>
        <h2>Product Information</h2>
  
        <ng-content></ng-content>
      </section>
    `
  })
  export class ProductCardComponent {}
  
  @Component({
    selector: 'commerce-product-details',
  
    imports: [ProductCardComponent],
  
    template: `
      <commerce-product-card>
        <p>Product: Laptop</p>
        <p>Price: USD 1200</p>
        <p>Availability: In stock</p>
      </commerce-product-card>
    `
  })
  export class ProductDetailsComponent {}
  
  // ProductCardComponent defines the surrounding structure.
  //
  // ProductDetailsComponent supplies the projected content.
  //
  // Angular renders the supplied paragraphs at the location
  // of ng-content inside ProductCardComponent.
  
  // ============================================================
  // EXAMPLE 2: PROVIDERS VS VIEWPROVIDERS
  // Domain: Enterprise SaaS
  // ============================================================
  
  @Injectable()
  export class BillingSessionService {
    private static nextId: number = 0;
  
    readonly instanceId: number =
      ++BillingSessionService.nextId;
  }
  
  // This component will be used both as a view child
  // and as a projected content child.
  
  @Component({
    selector: 'saas-session-reader',
  
    template: `
      <p>
        Session:
        {{ session?.instanceId ?? 'Not available' }}
      </p>
    `
  })
  export class SessionReaderComponent {
    // Optional injection prevents an injection error when
    // no matching provider is available.
    protected readonly session = inject(
      BillingSessionService,
      { optional: true }
    );
  }
  
  // ------------------------------------------------------------
  // APPROACH A: providers
  // ------------------------------------------------------------
  
  @Component({
    selector: 'saas-shared-billing-panel',
  
    imports: [SessionReaderComponent],
  
    // Available to the component, its view children
    // and its projected content.
    providers: [BillingSessionService],
  
    template: `
      <section>
        <h2>Shared Billing Panel</h2>
  
        <p>Panel session: {{ session.instanceId }}</p>
  
        <h3>View child</h3>
        <saas-session-reader />
  
        <h3>Projected content</h3>
        <ng-content></ng-content>
      </section>
    `
  })
  export class SharedBillingPanelComponent {
    protected readonly session = inject(
      BillingSessionService
    );
  }
  
  // ------------------------------------------------------------
  // APPROACH B: viewProviders
  // ------------------------------------------------------------
  
  @Component({
    selector: 'saas-private-billing-panel',
  
    imports: [SessionReaderComponent],
  
    // Available to this component and its own view.
    // Projected content cannot access this local provider.
    viewProviders: [BillingSessionService],
  
    template: `
      <section>
        <h2>Private Billing Panel</h2>
  
        <p>Panel session: {{ session.instanceId }}</p>
  
        <h3>View child</h3>
        <saas-session-reader />
  
        <h3>Projected content</h3>
        <ng-content></ng-content>
      </section>
    `
  })
  export class PrivateBillingPanelComponent {
    protected readonly session = inject(
      BillingSessionService
    );
  }
  
  // ------------------------------------------------------------
  // CONSUMER COMPONENT
  // ------------------------------------------------------------
  
  @Component({
    selector: 'saas-billing-dashboard',
  
    imports: [
      SharedBillingPanelComponent,
      PrivateBillingPanelComponent,
      SessionReaderComponent
    ],
  
    template: `
      <h1>Billing Dashboard</h1>
  
      <saas-shared-billing-panel>
        <saas-session-reader />
      </saas-shared-billing-panel>
  
      <saas-private-billing-panel>
        <saas-session-reader />
      </saas-private-billing-panel>
    `
  })
  export class BillingDashboardComponent {}
  
  // Illustrative expected output:
  //
  // Shared Billing Panel
  // Panel session: 1
  // View child: 1
  // Projected content: 1
  //
  // Private Billing Panel
  // Panel session: 2
  // View child: 2
  // Projected content: Not available
  //
  // The numeric identifiers depend on previously
  // created service instances.
  //
  // The important result is:
  //
  // providers:
  // The panel, its view child and projected content
  // receive the same local service instance.
  //
  // viewProviders:
  // The panel and its view child receive the same
  // local service instance.
  //
  // The projected content cannot access that instance.
  //
  // This example assumes no ancestor or application-level
  // provider registers BillingSessionService.
  
  // ============================================================
  // EXAMPLE 3: RESOLVING AN ANCESTOR PROVIDER
  // Domain: Data and Analytics
  // ============================================================
  
  export type ReportMode =
    | 'Organization'
    | 'Internal';
  
  export const REPORT_MODE =
    new InjectionToken<ReportMode>('REPORT_MODE');
  
  @Component({
    selector: 'analytics-mode-reader',
  
    template: `
      <p>Report mode: {{ mode }}</p>
    `
  })
  export class ReportModeReaderComponent {
    protected readonly mode = inject(REPORT_MODE);
  }
  
  @Component({
    selector: 'analytics-report-panel',
  
    imports: [ReportModeReaderComponent],
  
    // Only the component and its own view can access
    // this local configuration.
    viewProviders: [
      {
        provide: REPORT_MODE,
        useValue: 'Internal'
      }
    ],
  
    template: `
      <section>
        <h2>Internal Report Panel</h2>
  
        <p>Panel mode: {{ mode }}</p>
  
        <h3>View child</h3>
        <analytics-mode-reader />
  
        <h3>Projected content</h3>
        <ng-content></ng-content>
      </section>
    `
  })
  export class ReportPanelComponent {
    protected readonly mode = inject(REPORT_MODE);
  }
  
  @Component({
    selector: 'analytics-organization-dashboard',
  
    imports: [
      ReportPanelComponent,
      ReportModeReaderComponent
    ],
  
    // General configuration accessible through
    // the ancestor injector.
    providers: [
      {
        provide: REPORT_MODE,
        useValue: 'Organization'
      }
    ],
  
    template: `
      <h1>Organization Dashboard</h1>
  
      <analytics-report-panel>
        <analytics-mode-reader />
      </analytics-report-panel>
    `
  })
  export class OrganizationDashboardComponent {}
  
  // Expected output:
  //
  // Internal Report Panel
  // Panel mode: Internal
  // View child: Internal
  // Projected content: Organization
  //
  // The projected reader cannot access the report
  // panel's viewProviders configuration.
  //
  // However, Angular finds REPORT_MODE in the
  // organization dashboard's ancestor injector.
  //
  // Therefore, the projected reader receives
  // the Organization value instead of an error.
  
  // ============================================================
  // EXAMPLE 4: COMBINING PROVIDERS AND VIEWPROVIDERS
  // Domain: HealthTech
  // ============================================================
  
  @Injectable()
  export class AppointmentConfigurationService {
    readonly appointmentType: string = 'Consultation';
  }
  
  @Injectable()
  export class AppointmentDraftService {
    readonly draftStatus: string = 'In progress';
  }
  
  @Component({
    selector: 'med-appointment-information',
  
    template: `
      <p>
        Appointment type:
        {{ configuration.appointmentType }}
      </p>
  
      <p>
        Draft:
        {{ draft?.draftStatus ?? 'Not available' }}
      </p>
    `
  })
  export class AppointmentInformationComponent {
    protected readonly configuration = inject(
      AppointmentConfigurationService
    );
  
    protected readonly draft = inject(
      AppointmentDraftService,
      { optional: true }
    );
  }
  
  @Component({
    selector: 'med-appointment-editor',
  
    imports: [AppointmentInformationComponent],
  
    // Shared with both view and content children.
    providers: [AppointmentConfigurationService],
  
    // Restricted to the component and its own view.
    viewProviders: [AppointmentDraftService],
  
    template: `
      <section>
        <h2>Appointment Editor</h2>
  
        <h3>Internal appointment information</h3>
        <med-appointment-information />
  
        <h3>External content</h3>
        <ng-content></ng-content>
      </section>
    `
  })
  export class AppointmentEditorComponent {}
  
  @Component({
    selector: 'med-appointment-dashboard',
  
    imports: [
      AppointmentEditorComponent,
      AppointmentInformationComponent
    ],
  
    template: `
      <h1>Appointment Dashboard</h1>
  
      <med-appointment-editor>
        <med-appointment-information />
      </med-appointment-editor>
    `
  })
  export class AppointmentDashboardComponent {}
  
  // Expected output:
  //
  // Internal appointment information:
  // Appointment type: Consultation
  // Draft: In progress
  //
  // External content:
  // Appointment type: Consultation
  // Draft: Not available
  //
  // The configuration service is intentionally shared.
  //
  // The draft service is restricted to the editor's
  // internal view.
  //
  // This example assumes no alternative provider
  // for AppointmentDraftService.
  
  // ============================================================
  // COMMON MISTAKES
  // ============================================================
  
  // Mistake 1:
  // Assuming that projected content belongs to
  // the receiving component's own view.
  //
  // A projected component is declared by the consumer,
  // even when it is visually rendered inside the container.
  
  // ------------------------------------------------------------
  
  // Mistake 2:
  // Expecting content children to resolve a dependency
  // registered only through viewProviders.
  //
  // If the projected content needs that particular local
  // dependency, providers may be the appropriate choice.
  
  // ------------------------------------------------------------
  
  // Mistake 3:
  // Assuming optional injection always returns null.
  //
  // Angular continues searching for an accessible provider
  // according to its normal dependency resolution rules.
  //
  // Optional injection returns null only when no matching
  // provider can be resolved.
  
  // ------------------------------------------------------------
  
  // Mistake 4:
  // Using viewProviders as a security boundary.
  //
  // It controls dependency visibility, not authorization
  // or access to sensitive information.