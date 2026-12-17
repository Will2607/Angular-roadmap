// ============================================================
// ANGULAR COMPONENT IMPORTS
// ============================================================

// Educational examples for Angular 19 and later.
// Components are standalone by default unless explicitly
// configured with standalone: false.

import { Component, NgModule } from '@angular/core';

import {
  CommonModule,
  CurrencyPipe,
  NgClass
} from '@angular/common';

// ============================================================
// EXAMPLE 1: IMPORTING A STANDALONE COMPONENT
// Domain: Enterprise SaaS
// ============================================================

@Component({
  selector: 'saas-subscription-status',
  template: `
    <p>Subscription status: Active</p>
  `
})
export class SubscriptionStatusComponent {}

@Component({
  selector: 'saas-billing-summary',

  // Makes SubscriptionStatusComponent available
  // inside this component's template.
  imports: [SubscriptionStatusComponent],

  template: `
    <section>
      <h2>Billing Summary</h2>
      <p>Plan: Professional</p>
      <p>Billing cycle: Monthly</p>

      <saas-subscription-status />
    </section>
  `
})
export class BillingSummaryComponent {}

// Expected result:
// Billing Summary
// Plan: Professional
// Billing cycle: Monthly
// Subscription status: Active

// ============================================================
// EXAMPLE 2: IMPORTING MULTIPLE COMPONENTS
// Domain: Artificial Intelligence
// ============================================================

@Component({
  selector: 'ai-model-status',
  template: `
    <p>Model status: Operational</p>
  `
})
export class ModelStatusComponent {}

@Component({
  selector: 'ai-model-performance',
  template: `
    <p>Accuracy: 96.5%</p>
    <p>Average latency: 120 ms</p>
  `
})
export class ModelPerformanceComponent {}

@Component({
  selector: 'ai-monitoring-dashboard',

  // Both components are available to this template.
  imports: [
    ModelStatusComponent,
    ModelPerformanceComponent
  ],

  template: `
    <section>
      <h1>AI Monitoring Dashboard</h1>

      <ai-model-status />
      <ai-model-performance />
    </section>
  `
})
export class AiDashboardComponent {}

// Each child component has its own responsibility.
// The dashboard combines them into a larger interface.
// All displayed information is fictional and static.

// ============================================================
// EXAMPLE 3: IMPORTING A STANDALONE DIRECTIVE
// Domain: Cybersecurity
// ============================================================

@Component({
  selector: 'sec-system-status',

  // Makes the NgClass directive available
  // inside this template.
  imports: [NgClass],

  template: `
    <section>
      <h2>Infrastructure Status</h2>

      <p [ngClass]="{'operational': true}">
        All systems operational
      </p>
    </section>
  `,

  styles: `
    .operational {
      color: green;
      font-weight: 600;
    }
  `
})
export class SystemStatusComponent {}

// NgClass adds the operational CSS class
// because its condition evaluates to true.
//
// The TypeScript import at the top of this file
// makes NgClass accessible to TypeScript.
//
// The component imports array makes NgClass
// available to the Angular template.

// ============================================================
// EXAMPLE 4: IMPORTING A STANDALONE PIPE
// Domain: FinTech
// ============================================================

@Component({
  selector: 'fin-payment-amount',

  // Enables the currency pipe in this template.
  imports: [CurrencyPipe],

  template: `
    <section>
      <h2>Payment Amount</h2>

      <p>{{ 250 | currency:'USD' }}</p>
    </section>
  `
})
export class PaymentAmountComponent {}

// Expected output using the default en-US locale:
// Payment Amount
// $250.00
//
// CurrencyPipe changes the displayed representation
// without modifying the original numeric value.

// ============================================================
// EXAMPLE 5: IMPORTING AN EXISTING NGMODULE
// Domain: HealthTech
// ============================================================

@Component({
  selector: 'med-appointment',

  // This component belongs to an NgModule.
  standalone: false,

  template: `
    <section>
      <h2>Appointment Summary</h2>
      <p>Specialty: Cardiology</p>
      <p>Status: Confirmed</p>
    </section>
  `
})
export class AppointmentComponent {}

@NgModule({
  // AppointmentComponent belongs to this module.
  declarations: [AppointmentComponent],

  // Makes the appointment component available
  // to consumers that import this module.
  exports: [AppointmentComponent]
})
export class AppointmentModule {}

@Component({
  selector: 'med-clinic-dashboard',

  // Import the module rather than attempting to
  // import its non-standalone component directly.
  imports: [AppointmentModule],

  template: `
    <section>
      <h1>Clinic Dashboard</h1>

      <med-appointment />
    </section>
  `
})
export class ClinicDashboardComponent {}

// This demonstrates interoperability between
// standalone components and NgModule-based components.

// ============================================================
// EXAMPLE 6: COMMONMODULE VS INDIVIDUAL IMPORTS
// Domain: Banking
// ============================================================

// Approach A: Import CommonModule.

@Component({
  selector: 'bank-payment-summary',

  // CommonModule exports both NgClass and CurrencyPipe.
  imports: [CommonModule],

  template: `
    <section>
      <h2>Payment Summary</h2>

      <p [ngClass]="{'approved': true}">
        Payment approved
      </p>

      <p>{{ 750 | currency:'USD' }}</p>
    </section>
  `,

  styles: `
    .approved {
      color: green;
    }
  `
})
export class PaymentSummaryComponent {}

// Approach B: Import individual dependencies.

@Component({
  selector: 'bank-detailed-payment-summary',

  // Explicitly lists the required dependencies.
  imports: [NgClass, CurrencyPipe],

  template: `
    <section>
      <h2>Payment Summary</h2>

      <p [ngClass]="{'approved': true}">
        Payment approved
      </p>

      <p>{{ 750 | currency:'USD' }}</p>
    </section>
  `,

  styles: `
    .approved {
      color: green;
    }
  `
})
export class DetailedPaymentSummaryComponent {}

// Both approaches produce equivalent results.
//
// Individual imports make the template dependencies
// more explicit, but do not automatically guarantee
// a smaller JavaScript bundle.

// ============================================================
// EXAMPLE 7: INDEPENDENT TEMPLATE SCOPES
// Domain: Logistics and Supply Chain
// ============================================================

@Component({
  selector: 'log-delivery-status',
  template: `
    <p>Delivery status: Delivered</p>
  `
})
export class DeliveryStatusComponent {}

@Component({
  selector: 'log-shipment-summary',

  // DeliveryStatusComponent is available
  // inside the shipment template.
  imports: [DeliveryStatusComponent],

  template: `
    <section>
      <h2>Shipment Summary</h2>

      <log-delivery-status />
    </section>
  `
})
export class ShipmentSummaryComponent {}

@Component({
  selector: 'log-dashboard',

  // Only ShipmentSummaryComponent is directly
  // available inside this dashboard template.
  imports: [ShipmentSummaryComponent],

  template: `
    <section>
      <h1>Logistics Dashboard</h1>

      <log-shipment-summary />
    </section>
  `
})
export class LogisticsDashboardComponent {}

// The dashboard can render ShipmentSummaryComponent.
//
// ShipmentSummaryComponent can render
// DeliveryStatusComponent within its own template.
//
// However, the dashboard cannot directly use the
// delivery status selector unless that dependency
// is also made available to the dashboard.

// Correct configuration if the dashboard needs both:

@Component({
  selector: 'log-detailed-dashboard',

  imports: [
    ShipmentSummaryComponent,
    DeliveryStatusComponent
  ],

  template: `
    <section>
      <h1>Detailed Logistics Dashboard</h1>

      <log-shipment-summary />

      <h2>Latest Delivery</h2>

      <log-delivery-status />
    </section>
  `
})
export class DetailedLogisticsDashboardComponent {}

// ============================================================
// EXAMPLE 8: COMMON MISTAKES
// ============================================================

// Mistake 1:
// Using a component without importing it.

// @Component({
//   selector: 'invalid-billing-dashboard',
//   template: '<saas-subscription-status />'
// })
// export class InvalidBillingDashboardComponent {}

// Angular cannot recognize the component selector
// because SubscriptionStatusComponent is not
// available in this template's scope.

// Correct:

@Component({
  selector: 'valid-billing-dashboard',
  imports: [SubscriptionStatusComponent],
  template: '<saas-subscription-status />'
})
export class ValidBillingDashboardComponent {}

// ------------------------------------------------------------

// Mistake 2:
// Directly importing a non-standalone component.

// @Component({
//   selector: 'invalid-clinic-dashboard',
//   imports: [AppointmentComponent],
//   template: '<med-appointment />'
// })
// export class InvalidClinicDashboardComponent {}

// AppointmentComponent is not standalone.
// Import AppointmentModule instead.

// Correct:

@Component({
  selector: 'valid-clinic-dashboard',
  imports: [AppointmentModule],
  template: '<med-appointment />'
})
export class ValidClinicDashboardComponent {}

// ------------------------------------------------------------

// Mistake 3:
// Adding a service to the imports array.

export class PaymentService {
  getStatus(): string {
    return 'Approved';
  }
}

// Incorrect:
//
// imports: [PaymentService]
//
// PaymentService is not a template dependency.
// Services are handled through dependency injection.

// ------------------------------------------------------------

// Mistake 4:
// Defining component-level imports on a
// non-standalone component.

// @Component({
//   selector: 'invalid-shipment-dashboard',
//   standalone: false,
//   imports: [DeliveryStatusComponent],
//   template: '<log-delivery-status />'
// })
// export class InvalidShipmentDashboardComponent {}

// Correct approach using an NgModule:

@Component({
  selector: 'valid-shipment-dashboard',
  standalone: false,
  template: '<log-delivery-status />'
})
export class ValidShipmentDashboardComponent {}

@NgModule({
  declarations: [ValidShipmentDashboardComponent],

  // The standalone dependency is imported
  // at the NgModule level.
  imports: [DeliveryStatusComponent]
})
export class ShipmentDashboardModule {}

// ------------------------------------------------------------

// Mistake 5:
// Defining unnecessary template dependencies.

// @Component({
//   selector: 'unnecessary-dependencies',
//   imports: [CurrencyPipe, NgClass],
//   template: '<p>{{ 500 | currency }}</p>'
// })
// export class UnnecessaryDependenciesComponent {}

// NgClass is not used in the template.

// Correct:

@Component({
  selector: 'necessary-dependencies',
  imports: [CurrencyPipe],
  template: '<p>{{ 500 | currency }}</p>'
})
export class NecessaryDependenciesComponent {}