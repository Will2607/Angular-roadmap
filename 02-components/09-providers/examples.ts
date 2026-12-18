// ============================================================
// ANGULAR COMPONENT PROVIDERS
// Educational examples using modern Angular.
// ============================================================

import {
    Component,
    Injectable,
    InjectionToken,
    inject
  } from '@angular/core';
  
  // ============================================================
  // EXAMPLE 1: BASIC COMPONENT-LEVEL PROVIDER
  // Domain: E-commerce
  // ============================================================
  
  @Injectable()
  export class OrderService {
    calculateTotal(price: number, quantity: number): number {
      return price * quantity;
    }
  }
  
  @Component({
    selector: 'commerce-order-summary',
  
    // Registers OrderService in the component's injector.
    providers: [OrderService],
  
    template: `
      <h2>Order Summary</h2>
      <p>Total: USD {{ total }}</p>
    `
  })
  export class OrderSummaryComponent {
    private readonly orderService = inject(OrderService);
  
    protected readonly total: number =
      this.orderService.calculateTotal(150, 2);
  }
  
  // Expected result:
  // Total: USD 300
  //
  // The component requests OrderService.
  // Angular creates and supplies the dependency.
  
  // ============================================================
  // EXAMPLE 2: ROOT-LEVEL PROVIDER
  // Domain: Enterprise SaaS
  // ============================================================
  
  @Injectable({
    providedIn: 'root'
  })
  export class UserPreferencesService {
    readonly theme: string = 'dark';
    readonly language: string = 'en-GB';
  }
  
  @Component({
    selector: 'saas-user-header',
    template: `
      <p>Theme: {{ preferences.theme }}</p>
    `
  })
  export class UserHeaderComponent {
    protected readonly preferences = inject(
      UserPreferencesService
    );
  }
  
  @Component({
    selector: 'saas-user-profile',
    template: `
      <h2>User Preferences</h2>
      <p>Theme: {{ preferences.theme }}</p>
      <p>Language: {{ preferences.language }}</p>
    `
  })
  export class UserProfileComponent {
    protected readonly preferences = inject(
      UserPreferencesService
    );
  }
  
  @Component({
    selector: 'saas-preferences-dashboard',
    imports: [
      UserHeaderComponent,
      UserProfileComponent
    ],
    template: `
      <saas-user-header />
      <saas-user-profile />
    `
  })
  export class PreferencesDashboardComponent {}
  
  // Both components resolve UserPreferencesService
  // through the root injector.
  //
  // Since neither component overrides the provider,
  // both receive the same service instance.
  
  // ============================================================
  // EXAMPLE 3: INDEPENDENT COMPONENT INSTANCES
  // Domain: HealthTech
  // ============================================================
  
  @Injectable()
  export class AppointmentDraftService {
    private static nextId: number = 0;
  
    readonly instanceId: number =
      ++AppointmentDraftService.nextId;
  }
  
  @Component({
    selector: 'med-appointment-editor',
  
    // Each editor instance has its own local provider.
    providers: [AppointmentDraftService],
  
    template: `
      <section>
        <h2>Appointment Editor</h2>
        <p>Draft instance: {{ draft.instanceId }}</p>
      </section>
    `
  })
  export class AppointmentEditorComponent {
    protected readonly draft = inject(
      AppointmentDraftService
    );
  }
  
  @Component({
    selector: 'med-clinic-dashboard',
    imports: [AppointmentEditorComponent],
  
    template: `
      <h1>Clinic Dashboard</h1>
  
      <med-appointment-editor />
      <med-appointment-editor />
    `
  })
  export class ClinicDashboardComponent {}
  
  // The two editors receive different service instances.
  //
  // Illustrative result:
  // Appointment Editor A -> Draft instance: 1
  // Appointment Editor B -> Draft instance: 2
  //
  // The identifiers may vary if other instances
  // have already been created.
  
  // ============================================================
  // EXAMPLE 4: SHARING A LOCAL PROVIDER WITH CHILDREN
  // Domain: Data and Analytics
  // ============================================================
  
  @Injectable()
  export class AnalyticsSessionService {
    private static nextId: number = 0;
  
    readonly sessionId: number =
      ++AnalyticsSessionService.nextId;
  }
  
  @Component({
    selector: 'analytics-report-summary',
    template: `
      <h3>Report Summary</h3>
      <p>Session: {{ session.sessionId }}</p>
    `
  })
  export class ReportSummaryComponent {
    protected readonly session = inject(
      AnalyticsSessionService
    );
  }
  
  @Component({
    selector: 'analytics-report-dashboard',
    imports: [ReportSummaryComponent],
  
    // Provides one local session for the dashboard
    // and its descendants.
    providers: [AnalyticsSessionService],
  
    template: `
      <h2>Analytics Dashboard</h2>
      <p>Session: {{ session.sessionId }}</p>
  
      <analytics-report-summary />
    `
  })
  export class AnalyticsDashboardComponent {
    protected readonly session = inject(
      AnalyticsSessionService
    );
  }
  
  // The dashboard and its child resolve the dependency
  // through the dashboard's local provider.
  //
  // Both display the same session identifier.
  
  // ============================================================
  // EXAMPLE 5: OVERRIDING A ROOT-LEVEL PROVIDER
  // Domain: Cloud and DevOps
  // ============================================================
  
  @Injectable({
    providedIn: 'root'
  })
  export class MonitoringSessionService {
    private static nextId: number = 0;
  
    readonly instanceId: number =
      ++MonitoringSessionService.nextId;
  }
  
  @Component({
    selector: 'cloud-shared-monitor',
    template: `
      <p>Shared session: {{ session.instanceId }}</p>
    `
  })
  export class SharedMonitorComponent {
    protected readonly session = inject(
      MonitoringSessionService
    );
  }
  
  @Component({
    selector: 'cloud-isolated-monitor',
  
    // Overrides the root provider locally.
    providers: [MonitoringSessionService],
  
    template: `
      <p>Isolated session: {{ session.instanceId }}</p>
    `
  })
  export class IsolatedMonitorComponent {
    protected readonly session = inject(
      MonitoringSessionService
    );
  }
  
  @Component({
    selector: 'cloud-monitoring-dashboard',
    imports: [
      SharedMonitorComponent,
      IsolatedMonitorComponent
    ],
    template: `
      <cloud-shared-monitor />
      <cloud-shared-monitor />
      <cloud-isolated-monitor />
    `
  })
  export class MonitoringDashboardComponent {}
  
  // The two shared monitors use the same root instance.
  //
  // The isolated monitor uses a different instance.
  //
  // Providing the service locally does not replace
  // the root instance for the rest of the application.
  
  // ============================================================
  // EXAMPLE 6: USECLASS
  // Domain: Cybersecurity
  // ============================================================
  
  export abstract class NotificationService {
    abstract getMessage(): string;
  }
  
  @Injectable()
  export class SecurityNotificationService
    extends NotificationService {
  
    override getMessage(): string {
      return 'Security monitoring is active';
    }
  }
  
  @Component({
    selector: 'sec-notification-panel',
  
    providers: [
      {
        provide: NotificationService,
        useClass: SecurityNotificationService
      }
    ],
  
    template: `
      <h2>Security Notifications</h2>
      <p>{{ message }}</p>
    `
  })
  export class NotificationPanelComponent {
    private readonly notificationService = inject(
      NotificationService
    );
  
    protected readonly message: string =
      this.notificationService.getMessage();
  }
  
  // The component requests NotificationService.
  //
  // Angular provides an instance of
  // SecurityNotificationService instead.
  //
  // Output: Security monitoring is active
  
  // ============================================================
  // EXAMPLE 7: USEVALUE
  // Domain: Artificial Intelligence
  // ============================================================
  
  export interface ModelConfig {
    readonly modelName: string;
    readonly timeout: number;
    readonly monitoringEnabled: boolean;
  }
  
  // Runtime identifier for the configuration dependency.
  export const MODEL_CONFIG =
    new InjectionToken<ModelConfig>('MODEL_CONFIG');
  
  const modelConfig: ModelConfig = {
    modelName: 'Forecast Model',
    timeout: 5000,
    monitoringEnabled: true
  };
  
  @Component({
    selector: 'ai-model-configuration',
  
    providers: [
      {
        provide: MODEL_CONFIG,
        useValue: modelConfig
      }
    ],
  
    template: `
      <h2>AI Model Configuration</h2>
  
      <p>Model: {{ config.modelName }}</p>
      <p>Timeout: {{ config.timeout }} ms</p>
      <p>Monitoring: {{ config.monitoringEnabled }}</p>
    `
  })
  export class ModelConfigurationComponent {
    protected readonly config = inject(MODEL_CONFIG);
  }
  
  // Angular returns the existing configuration object.
  //
  // No service class needs to be instantiated.
  
  // ============================================================
  // EXAMPLE 8: USEFACTORY
  // Domain: Logistics and Supply Chain
  // ============================================================
  
  export type DeliveryRegion = 'domestic' | 'international';
  
  export const DELIVERY_REGION =
    new InjectionToken<DeliveryRegion>('DELIVERY_REGION');
  
  export class DeliveryPolicy {
    constructor(
      public readonly estimatedDays: number
    ) {}
  }
  
  export function createDeliveryPolicy(): DeliveryPolicy {
    // Provider factories execute in an injection context.
    const region = inject(DELIVERY_REGION);
  
    if (region === 'domestic') {
      return new DeliveryPolicy(2);
    }
  
    return new DeliveryPolicy(7);
  }
  
  @Component({
    selector: 'log-delivery-estimate',
  
    providers: [
      {
        provide: DELIVERY_REGION,
        useValue: 'domestic'
      },
      {
        provide: DeliveryPolicy,
        useFactory: createDeliveryPolicy
      }
    ],
  
    template: `
      <h2>Delivery Estimate</h2>
      <p>{{ policy.estimatedDays }} days</p>
    `
  })
  export class DeliveryEstimateComponent {
    protected readonly policy = inject(DeliveryPolicy);
  }
  
  // Angular calls the factory to resolve DeliveryPolicy.
  //
  // The factory obtains DELIVERY_REGION and creates
  // the appropriate delivery policy.
  //
  // Expected output: 2 days
  
  // ============================================================
  // EXAMPLE 9: USEEXISTING
  // Domain: FinTech
  // ============================================================
  
  @Injectable()
  export class TransactionService {
    readonly status: string = 'Approved';
  }
  
  export const PAYMENT_TRACKER =
    new InjectionToken<TransactionService>(
      'PAYMENT_TRACKER'
    );
  
  @Component({
    selector: 'fin-transaction-monitor',
  
    providers: [
      TransactionService,
      {
        provide: PAYMENT_TRACKER,
        useExisting: TransactionService
      }
    ],
  
    template: `
      <h2>Transaction Monitor</h2>
  
      <p>Status: {{ transactionService.status }}</p>
      <p>Same service instance: {{ sameInstance }}</p>
    `
  })
  export class TransactionMonitorComponent {
    protected readonly transactionService = inject(
      TransactionService
    );
  
    private readonly paymentTracker = inject(
      PAYMENT_TRACKER
    );
  
    protected readonly sameInstance: boolean =
      this.transactionService === this.paymentTracker;
  }
  
  // Expected output:
  // Status: Approved
  // Same service instance: true
  //
  // PAYMENT_TRACKER is an alias for TransactionService.
  
  // ============================================================
  // EXAMPLE 10: USECLASS VS USEEXISTING
  // ============================================================
  
  @Component({
    selector: 'fin-independent-trackers',
  
    providers: [
      TransactionService,
      {
        provide: PAYMENT_TRACKER,
        useClass: TransactionService
      }
    ],
  
    template: `
      <p>Same service instance: {{ sameInstance }}</p>
    `
  })
  export class IndependentTrackersComponent {
    private readonly transactionService = inject(
      TransactionService
    );
  
    private readonly paymentTracker = inject(
      PAYMENT_TRACKER
    );
  
    protected readonly sameInstance: boolean =
      this.transactionService === this.paymentTracker;
  }
  
  // Expected output:
  // Same service instance: false
  //
  // Both tokens have their own class provider.
  //
  // Unlike useExisting, useClass does not create
  // an alias for an existing service instance.
  
  // ============================================================
  // COMMON MISTAKES
  // ============================================================
  
  // Mistake 1: Importing a service as a template dependency.
  //
  // @Component({
  //   imports: [OrderService],
  //   template: '<h2>Orders</h2>'
  // })
  // export class InvalidOrdersComponent {}
  //
  // Services belong in dependency injection configuration,
  // not in the imports array.
  
  // ------------------------------------------------------------
  
  // Mistake 2: Requesting a service without a provider.
  //
  // @Injectable()
  // export class UnregisteredService {}
  //
  // @Component({
  //   template: '<h2>Report</h2>'
  // })
  // export class InvalidReportComponent {
  //   private readonly service = inject(UnregisteredService);
  // }
  //
  // Assuming no ancestor or environment injector provides
  // UnregisteredService, Angular cannot resolve it.
  
  // ------------------------------------------------------------
  
  // Mistake 3: Accidentally creating local instances
  // of a service intended to be shared.
  //
  // @Component({
  //   providers: [UserPreferencesService],
  //   template: '<h2>Preferences</h2>'
  // })
  // export class IsolatedPreferencesComponent {}
  //
  // This is technically valid, but it overrides the
  // root provider and creates an independent instance.
  //
  // Only configure it this way when local isolation
  // is actually required.
  
  // ------------------------------------------------------------
  
  // Mistake 4: Calling inject() from an arbitrary method.
  //
  // export class InvalidInjectionComponent {
  //   getService(): OrderService {
  //     return inject(OrderService);
  //   }
  // }
  //
  // An ordinary method is not automatically executed
  // within an Angular injection context.
  //
  // Prefer requesting the dependency during component
  // field initialization and then using the stored reference.