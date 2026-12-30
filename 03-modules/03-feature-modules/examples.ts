
// ======================================================
// 03.03. Feature Modules
// ======================================================
//
// Educational examples targeting modern Angular.
//
// The examples focus on:
//
// - Business-oriented organization.
// - Feature Module responsibilities.
// - Shared functionality.
// - Public and internal components.
// - Feature composition.
// - High cohesion and low coupling.
// - Standalone feature architecture.
//
// No Angular application is bootstrapped by this file.
//
// ======================================================

import {
    Component,
    Input,
    NgModule,
    Injectable,
    inject,
  } from '@angular/core';
  
  import { CommonModule } from '@angular/common';
  
  import { BrowserModule } from '@angular/platform-browser';
  
  
  // ======================================================
  // 1. Shared Module
  // Domain: Reusable enterprise UI
  // ======================================================
  
  // This component is intentionally independent of
  // any specific business functionality.
  //
  // It receives a label and displays it.
  //
  // It does not determine whether a payment was approved,
  // an appointment was confirmed or an order was delivered.
  
  @Component({
    selector: 'app-status-badge',
    standalone: false,
    template: `
      <span class="status-badge">
        {{ label }}
      </span>
    `,
    styles: [
      `
        .status-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 6px;
          background-color: #e2e8f0;
          color: #334155;
          font-size: 14px;
        }
      `,
    ],
  })
  export class StatusBadgeComponent {
    @Input({ required: true })
    label!: string;
  }
  
  
  @NgModule({
    declarations: [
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
  //       |
  //       v
  // StatusBadgeComponent
  //
  // The component can be reused by unrelated features.
  //
  // It does not contain payment, healthcare, logistics
  // or subscription management rules.
  
  
  // ======================================================
  // 2. Payments Feature Module
  // Domain: Digital banking
  // ======================================================
  
  type PaymentStatus =
    | 'Pending'
    | 'Approved'
    | 'Rejected';
  
  interface Payment {
    id: string;
    amount: number;
    currency: string;
    status: PaymentStatus;
  }
  
  
  // ------------------------------------------------------
  // Internal payment service
  // ------------------------------------------------------
  
  @Injectable()
  export class PaymentService {
    getLatestPayment(): Payment {
      return {
        id: 'PAY-001',
        amount: 450,
        currency: 'USD',
        status: 'Approved',
      };
    }
  }
  
  // The service contains simulated payment information.
  //
  // It is logically associated with the payment feature.
  // No real financial transaction is performed.
  
  
  // ------------------------------------------------------
  // Internal payment details component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-payment-details',
    standalone: false,
    template: `
      <section>
        <p>Payment reference: {{ payment.id }}</p>
  
        <p>
          Amount:
          {{ payment.amount | currency:payment.currency }}
        </p>
  
        <app-status-badge [label]="payment.status" />
      </section>
    `,
  })
  export class PaymentDetailsComponent {
    @Input({ required: true })
    payment!: Payment;
  }
  
  
  // ------------------------------------------------------
  // Public payment overview component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-payment-overview',
    standalone: false,
    template: `
      <section>
        <h2>Latest payment</h2>
  
        <app-payment-details [payment]="payment" />
      </section>
    `,
  })
  export class PaymentOverviewComponent {
    private readonly paymentService =
      inject(PaymentService);
  
    readonly payment =
      this.paymentService.getLatestPayment();
  }
  
  
  // ------------------------------------------------------
  // Feature Module definition
  // ------------------------------------------------------
  
  @NgModule({
    declarations: [
      PaymentDetailsComponent,
      PaymentOverviewComponent,
    ],
    imports: [
      CommonModule,
      SharedUiModule,
    ],
    providers: [
      PaymentService,
    ],
    exports: [
      PaymentOverviewComponent,
    ],
  })
  export class PaymentsModule {}
  
  
  // Architecture:
  //
  // PaymentsModule
  // |
  // |-- PaymentOverviewComponent  -> Public
  // |-- PaymentDetailsComponent   -> Internal
  // |-- PaymentService           -> Injectable dependency
  // |
  // |-- imports SharedUiModule
  // |-- imports CommonModule
  //
  // Each element supports payment-related functionality.
  //
  // The public template entry point is:
  //
  // <app-payment-overview />
  //
  // Other consumers do not need to know how payment
  // details are internally displayed.
  //
  // Expected rendered content with an en-US locale:
  //
  // Latest payment
  // Payment reference: PAY-001
  // Amount: $450.00
  // Approved
  //
  // Important:
  //
  // Registering PaymentService in this module does not
  // necessarily restrict its injectable instance to
  // payment components when the module is eagerly imported.
  
  
  // ======================================================
  // 3. Accounts Feature Module
  // Domain: Digital banking
  // ======================================================
  
  interface BankAccount {
    id: string;
    type: string;
    balance: number;
    currency: string;
    status: 'Active' | 'Restricted';
  }
  
  
  @Component({
    selector: 'app-account-summary',
    standalone: false,
    template: `
      <section>
        <h2>Account summary</h2>
  
        <p>Account: {{ account.id }}</p>
        <p>Type: {{ account.type }}</p>
  
        <p>
          Available balance:
          {{ account.balance | currency:account.currency }}
        </p>
  
        <app-status-badge [label]="account.status" />
      </section>
    `,
  })
  export class AccountSummaryComponent {
    readonly account: BankAccount = {
      id: 'ACC-001',
      type: 'Savings',
      balance: 8500,
      currency: 'USD',
      status: 'Active',
    };
  }
  
  
  @NgModule({
    declarations: [
      AccountSummaryComponent,
    ],
    imports: [
      CommonModule,
      SharedUiModule,
    ],
    exports: [
      AccountSummaryComponent,
    ],
  })
  export class AccountsModule {}
  
  
  // Explanation:
  //
  // AccountsModule is responsible for account-related
  // presentation.
  //
  // PaymentsModule is responsible for payment-related
  // presentation.
  //
  // Both features consume SharedUiModule.
  //
  // Neither feature needs to import the other merely
  // to display a reusable status badge.
  //
  // This keeps the features focused and reduces
  // unnecessary coupling.
  
  
  // ======================================================
  // 4. Composing Multiple Feature Modules
  // Domain: Digital banking
  // ======================================================
  
  @Component({
    selector: 'app-banking-dashboard',
    standalone: false,
    template: `
      <main>
        <h1>Digital banking</h1>
  
        <app-account-summary />
  
        <app-payment-overview />
      </main>
    `,
  })
  export class BankingDashboardComponent {}
  
  
  @NgModule({
    declarations: [
      BankingDashboardComponent,
    ],
    imports: [
      AccountsModule,
      PaymentsModule,
    ],
    exports: [
      BankingDashboardComponent,
    ],
  })
  export class BankingDashboardModule {}
  
  
  // Feature composition:
  //
  // BankingDashboardModule
  // |
  // |-- AccountsModule
  // |       |
  // |       --> SharedUiModule
  // |
  // |-- PaymentsModule
  //         |
  //         --> SharedUiModule
  //
  // The dashboard composes the public components exposed
  // by both features.
  //
  // It does not directly depend on PaymentDetailsComponent.
  //
  // PaymentDetailsComponent remains an internal template
  // element of PaymentsModule.
  
  
  // ======================================================
  // 5. Root Module Responsibilities
  // Domain: Digital banking
  // ======================================================
  
  @Component({
    selector: 'app-root',
    standalone: false,
    template: `
      <app-banking-dashboard />
    `,
  })
  export class AppComponent {}
  
  
  @NgModule({
    declarations: [
      AppComponent,
    ],
    imports: [
      BrowserModule,
      BankingDashboardModule,
    ],
    bootstrap: [
      AppComponent,
    ],
  })
  export class AppModule {}
  
  
  // Explanation:
  //
  // AppModule is responsible for the application's
  // initial composition.
  //
  // It does not declare every account or payment component.
  //
  // The responsibility of each feature remains with its
  // corresponding module.
  //
  // AppModule
  // |
  // --> BankingDashboardModule
  //     |
  //     |-- AccountsModule
  //     |
  //     |-- PaymentsModule
  //
  // These are ordinary module imports.
  //
  // They do not automatically establish lazy loading.
  
  
  // ======================================================
  // 6. Another Independent Feature
  // Domain: Healthcare
  // ======================================================
  
  type AppointmentStatus =
    | 'Scheduled'
    | 'Confirmed'
    | 'Cancelled';
  
  interface Appointment {
    id: string;
    patient: string;
    department: string;
    date: string;
    status: AppointmentStatus;
  }
  
  
  @Component({
    selector: 'app-appointment-details',
    standalone: false,
    template: `
      <section>
        <p>Patient: {{ appointment.patient }}</p>
        <p>Department: {{ appointment.department }}</p>
        <p>Date: {{ appointment.date }}</p>
  
        <app-status-badge [label]="appointment.status" />
      </section>
    `,
  })
  export class AppointmentDetailsComponent {
    @Input({ required: true })
    appointment!: Appointment;
  }
  
  
  @Component({
    selector: 'app-appointment-overview',
    standalone: false,
    template: `
      <h2>Upcoming appointment</h2>
  
      <app-appointment-details
        [appointment]="appointment"
      />
    `,
  })
  export class AppointmentOverviewComponent {
    readonly appointment: Appointment = {
      id: 'APT-001',
      patient: 'Charlotte Wilson',
      department: 'Cardiology',
      date: '2027-01-15',
      status: 'Confirmed',
    };
  }
  
  
  @NgModule({
    declarations: [
      AppointmentDetailsComponent,
      AppointmentOverviewComponent,
    ],
    imports: [
      SharedUiModule,
    ],
    exports: [
      AppointmentOverviewComponent,
    ],
  })
  export class AppointmentsModule {}
  
  
  // This feature belongs to a separate healthcare
  // application scenario.
  //
  // It is not imported into the banking application.
  //
  // The reusable StatusBadgeComponent can display
  // appointment information without containing
  // healthcare-specific business rules.
  //
  // Expected output:
  //
  // Upcoming appointment
  // Patient: Charlotte Wilson
  // Department: Cardiology
  // Date: 2027-01-15
  // Confirmed
  
  
  // ======================================================
  // 7. Feature Architecture with Standalone Components
  // Domain: E-commerce
  // ======================================================
  
  type OrderStatus =
    | 'Processing'
    | 'Shipped'
    | 'Delivered';
  
  interface Order {
    id: string;
    customer: string;
    total: number;
    status: OrderStatus;
  }
  
  
  // ------------------------------------------------------
  // Supporting standalone component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-order-status',
    standalone: true,
    template: `
      <p>Order status: {{ status }}</p>
    `,
  })
  export class OrderStatusComponent {
    @Input({ required: true })
    status!: OrderStatus;
  }
  
  
  // ------------------------------------------------------
  // Main standalone feature component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-order-overview',
    standalone: true,
    imports: [
      CommonModule,
      OrderStatusComponent,
    ],
    template: `
      <section>
        <h2>Order overview</h2>
  
        <p>Reference: {{ order.id }}</p>
        <p>Customer: {{ order.customer }}</p>
        <p>Total: {{ order.total | currency:'USD' }}</p>
  
        <app-order-status [status]="order.status" />
      </section>
    `,
  })
  export class OrderOverviewComponent {
    readonly order: Order = {
      id: 'ORD-001',
      customer: 'Oliver Bennett',
      total: 129.90,
      status: 'Shipped',
    };
  }
  
  
  // Recommended feature-oriented organization:
  //
  // orders/
  // |
  // |-- order-overview/
  // |   |-- order-overview.ts
  // |
  // |-- order-status/
  // |   |-- order-status.ts
  // |
  // --> order.model.ts
  //
  // No OrdersModule is required.
  //
  // The feature still has:
  //
  // - A recognizable business responsibility.
  // - Related components.
  // - Shared data structures.
  // - Explicit dependencies.
  //
  // Business modularity remains valid without NgModules.
  //
  // Expected rendered content:
  //
  // Order overview
  // Reference: ORD-001
  // Customer: Oliver Bennett
  // Total: $129.90
  // Order status: Shipped
  
  
  // ======================================================
  // 8. Reusing Standalone Features
  // Domain: SaaS administration
  // ======================================================
  
  @Component({
    selector: 'app-subscription-overview',
    standalone: true,
    template: `
      <section>
        <h2>Subscription overview</h2>
  
        <p>Plan: Enterprise</p>
        <p>Status: Active</p>
      </section>
    `,
  })
  export class SubscriptionOverviewComponent {}
  
  
  @Component({
    selector: 'app-usage-overview',
    standalone: true,
    template: `
      <section>
        <h2>Platform usage</h2>
  
        <p>API requests: 12500</p>
        <p>Active users: 84</p>
      </section>
    `,
  })
  export class UsageOverviewComponent {}
  
  
  @Component({
    selector: 'app-administration-dashboard',
    standalone: true,
    imports: [
      SubscriptionOverviewComponent,
      UsageOverviewComponent,
    ],
    template: `
      <main>
        <h1>Administration dashboard</h1>
  
        <app-subscription-overview />
  
        <app-usage-overview />
      </main>
    `,
  })
  export class AdministrationDashboardComponent {}
  
  
  // Architectural structure:
  //
  // AdministrationDashboardComponent
  // |
  // |-- SubscriptionOverviewComponent
  // |
  // |-- UsageOverviewComponent
  //
  // Each standalone component represents the public
  // entry point of a different feature.
  //
  // A real application could organize them in:
  //
  // subscriptions/
  // usage-analytics/
  // administration/
  //
  // The dashboard composes their functionality without
  // requiring a separate NgModule for each feature.
  
  
  // ======================================================
  // 9. Architectural Anti-patterns
  // ======================================================
  
  
  // ------------------------------------------------------
  // Anti-pattern 1: Declaring a component in multiple modules
  // ------------------------------------------------------
  
  // @NgModule({
  //   declarations: [
  //     PaymentDetailsComponent,
  //   ],
  // })
  // export class DuplicatePaymentsModule {}
  
  
  // This configuration would be invalid.
  //
  // PaymentDetailsComponent already belongs to
  // PaymentsModule.
  //
  // Reuse the existing feature through its public API.
  
  
  // ------------------------------------------------------
  // Anti-pattern 2: Importing a non-standalone internal
  // component directly into a standalone component
  // ------------------------------------------------------
  
  // @Component({
  //   selector: 'app-invalid-payment-consumer',
  //   standalone: true,
  //   imports: [
  //     PaymentDetailsComponent,
  //   ],
  //   template: '<app-payment-details />',
  // })
  // export class InvalidPaymentConsumerComponent {}
  
  
  // PaymentDetailsComponent is non-standalone.
  //
  // It is also not exported by PaymentsModule.
  //
  // The correct architectural approach in this
  // example is to import PaymentsModule and use
  // PaymentOverviewComponent.
  
  
  // ------------------------------------------------------
  // Anti-pattern 3: Exporting unnecessary internal elements
  // ------------------------------------------------------
  
  // Hypothetical alternative configuration:
  //
  // exports: [
  //   PaymentOverviewComponent,
  //   PaymentDetailsComponent,
  // ]
  //
  // Angular would permit these exports if both components
  // belong to the module.
  //
  // However, exposing PaymentDetailsComponent without
  // a genuine external requirement expands the public
  // template API unnecessarily.
  //
  // This is an architectural concern rather than
  // an Angular compilation error.
  
  
  // ------------------------------------------------------
  // Anti-pattern 4: Circular feature dependencies
  // ------------------------------------------------------
  //
  // Hypothetical design:
  //
  // AccountsModule imports PaymentsModule.
  // PaymentsModule imports AccountsModule.
  //
  // This creates a circular module dependency.
  //
  // Prefer a clearer dependency direction and carefully
  // defined interfaces.
  //
  // Do not solve circular dependencies by moving all
  // business functionality into SharedUiModule.
  
  
  // ======================================================
  // Key takeaways
  // ======================================================
  //
  // 1. Feature Modules organize application functionality.
  //
  // 2. Feature ownership should follow meaningful
  //    business responsibilities.
  //
  // 3. Shared Modules provide reusable elements.
  //
  // 4. The root module primarily composes and initializes
  //    the traditional module-based application.
  //
  // 5. High cohesion keeps related functionality together.
  //
  // 6. Low coupling reduces unnecessary dependencies.
  //
  // 7. Export only the template elements consumers need.
  //
  // 8. NgModule template boundaries do not automatically
  //    enforce source-code or dependency injection isolation.
  //
  // 9. Feature Modules do not automatically enable
  //    lazy loading.
  //
  // 10. Standalone components support feature-oriented
  //     architecture without requiring NgModules.
  //
  // ======================================================
  