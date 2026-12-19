// ============================================================
// ANGULAR VIEW ENCAPSULATION
// Educational examples using modern Angular.
// ============================================================

import {
    Component,
    ViewEncapsulation
  } from '@angular/core';
  
  // ============================================================
  // EXAMPLE 1: EMULATED ENCAPSULATION
  // Domain: Banking
  // ============================================================
  
  @Component({
    selector: 'bank-account-summary',
  
    template: `
      <section>
        <h2 class="demo-bank-title">Account Summary</h2>
        <p>Account status: Active</p>
      </section>
    `,
  
    styles: `
      .demo-bank-title {
        color: #2563eb;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class AccountSummaryComponent {}
  
  @Component({
    selector: 'bank-payment-summary',
  
    template: `
      <section>
        <h2 class="demo-bank-title">Payment Summary</h2>
        <p>Payment status: Approved</p>
      </section>
    `,
  
    styles: `
      .demo-bank-title {
        color: #15803d;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class PaymentSummaryComponent {}
  
  @Component({
    selector: 'bank-encapsulation-dashboard',
  
    imports: [
      AccountSummaryComponent,
      PaymentSummaryComponent
    ],
  
    template: `
      <h1>Banking Dashboard</h1>
  
      <bank-account-summary />
      <bank-payment-summary />
    `
  })
  export class BankingDashboardComponent {}
  
  // Expected appearance under ordinary default CSS:
  //
  // Account Summary: Blue
  // Payment Summary: Green
  //
  // Both components use the same CSS class name.
  //
  // Angular scopes each component's styles by generating
  // HTML attributes and transforming CSS selectors.
  //
  // The styles do not unintentionally affect each other.
  
  // ============================================================
  // EXAMPLE 2: VIEWENCAPSULATION.NONE
  // Domain: Cybersecurity
  // ============================================================
  
  @Component({
    selector: 'sec-global-status',
  
    template: `
      <section>
        <p class="demo-security-status">
          Infrastructure status: Operational
        </p>
      </section>
    `,
  
    styles: `
      .demo-security-status {
        color: #15803d;
        font-weight: bold;
      }
    `,
  
    // Disables Angular's component CSS scoping.
    encapsulation: ViewEncapsulation.None
  })
  export class GlobalSecurityStatusComponent {}
  
  @Component({
    selector: 'sec-service-status',
  
    template: `
      <p class="demo-security-status">
        Service status: Available
      </p>
    `
  })
  export class SecurityServiceStatusComponent {}
  
  @Component({
    selector: 'sec-encapsulation-dashboard',
  
    imports: [
      GlobalSecurityStatusComponent,
      SecurityServiceStatusComponent
    ],
  
    template: `
      <h1>Security Dashboard</h1>
  
      <sec-global-status />
      <sec-service-status />
  
      <p class="demo-security-status">
        Monitoring status: Active
      </p>
    `
  })
  export class SecurityDashboardComponent {}
  
  // Expected appearance:
  //
  // All three matching status paragraphs appear
  // green and bold once the global component styles
  // are included, assuming no competing CSS rules.
  //
  // The CSS rule is not limited to
  // GlobalSecurityStatusComponent.
  //
  // The demo-specific class name limits accidental
  // interference with unrelated educational examples.
  
  // ============================================================
  // EXAMPLE 3: SHADOW DOM
  // Domain: Industrial IoT
  // ============================================================
  
  @Component({
    selector: 'iot-device-monitor',
  
    template: `
      <section>
        <h2 class="demo-iot-title">Device Monitor</h2>
        <p>Device status: Online</p>
        <p>Temperature: 24°C</p>
      </section>
    `,
  
    styles: `
      :host {
        display: block;
        padding: 16px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
      }
  
      .demo-iot-title {
        color: #7c3aed;
      }
    `,
  
    // Uses a native browser shadow root.
    encapsulation: ViewEncapsulation.ShadowDom
  })
  export class DeviceMonitorComponent {}
  
  @Component({
    selector: 'iot-monitoring-dashboard',
  
    imports: [DeviceMonitorComponent],
  
    template: `
      <h1>Industrial Monitoring Dashboard</h1>
  
      <h2 class="demo-iot-title">
        External Monitoring Section
      </h2>
  
      <iot-device-monitor />
    `,
  
    styles: `
      .demo-iot-title {
        color: #334155;
      }
    `
  })
  export class MonitoringDashboardComponent {}
  
  // Expected appearance:
  //
  // External Monitoring Section: Slate
  // Device Monitor: Purple
  //
  // DeviceMonitorComponent renders its own template
  // and styles inside a native shadow root.
  //
  // Its internal title rule does not match the
  // external heading outside the shadow tree.
  //
  // Angular's standard ShadowDom renderer may include
  // shared Angular styles inside the shadow root.
  //
  // CSS inheritance also continues to apply.
  
  // ============================================================
  // EXAMPLE 4: STYLING THE HOST ELEMENT
  // Domain: Enterprise SaaS
  // ============================================================
  
  @Component({
    selector: 'saas-subscription-card',
  
    template: `
      <h2>Subscription Details</h2>
      <p>Plan: Professional</p>
      <p>Billing cycle: Monthly</p>
    `,
  
    styles: `
      :host {
        display: block;
        padding: 20px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
      }
  
      :host(.compact) {
        padding: 8px;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class SubscriptionCardComponent {}
  
  @Component({
    selector: 'saas-subscription-dashboard',
  
    imports: [SubscriptionCardComponent],
  
    template: `
      <h1>Subscription Dashboard</h1>
  
      <h2>Standard card</h2>
  
      <saas-subscription-card />
  
      <h2>Compact card</h2>
  
      <saas-subscription-card class="compact" />
    `
  })
  export class SubscriptionDashboardComponent {}
  
  // Expected result:
  //
  // Standard card host padding: 20px
  // Compact card host padding: 8px
  //
  // :host targets the component's own host element.
  //
  // :host(.compact) targets the host when it has
  // the compact CSS class.
  
  // ============================================================
  // EXAMPLE 5: HOST CONTEXT
  // Domain: Data and Analytics
  // ============================================================
  
  @Component({
    selector: 'analytics-metric-card',
  
    template: `
      <h2>Monthly Revenue</h2>
      <p>USD 125,000</p>
    `,
  
    styles: `
      :host {
        display: block;
        padding: 16px;
        background-color: white;
        color: #1e293b;
      }
  
      :host-context(.demo-dark-theme) {
        background-color: #111827;
        color: white;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class MetricCardComponent {}
  
  @Component({
    selector: 'analytics-themed-dashboard',
  
    imports: [MetricCardComponent],
  
    template: `
      <h1>Analytics Dashboard</h1>
  
      <h2>Light context</h2>
  
      <analytics-metric-card />
  
      <h2>Dark context</h2>
  
      <section class="demo-dark-theme">
        <analytics-metric-card />
      </section>
    `
  })
  export class ThemedDashboardComponent {}
  
  // Expected appearance:
  //
  // Metric card outside the dark context:
  // White background and dark text.
  //
  // Metric card inside the dark context:
  // Dark background and white text.
  //
  // Angular transforms :host-context in Emulated mode.
  //
  // Native browser :host-context is deprecated.
  // CSS custom properties are often preferable
  // for modern theming systems.
  
  // ============================================================
  // EXAMPLE 6: CSS CUSTOM PROPERTIES
  // Domain: InsurTech
  // ============================================================
  
  @Component({
    selector: 'insurance-policy-card',
  
    template: `
      <h2>Policy Information</h2>
      <p>Policy type: Commercial Insurance</p>
      <p>Status: Active</p>
    `,
  
    styles: `
      :host {
        display: block;
  
        padding: var(--policy-padding, 16px);
  
        background-color:
          var(--policy-background, #ffffff);
  
        color:
          var(--policy-text-color, #1e293b);
  
        border: 1px solid #cbd5e1;
        border-radius: 8px;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class PolicyCardComponent {}
  
  @Component({
    selector: 'insurance-policy-dashboard',
  
    imports: [PolicyCardComponent],
  
    template: `
      <h1>Policy Dashboard</h1>
  
      <h2>Default appearance</h2>
  
      <insurance-policy-card />
  
      <h2>Custom appearance</h2>
  
      <insurance-policy-card class="custom-policy" />
    `,
  
    styles: `
      insurance-policy-card.custom-policy {
        --policy-padding: 24px;
        --policy-background: #1e293b;
        --policy-text-color: #ffffff;
      }
    `
  })
  export class PolicyDashboardComponent {}
  
  // The parent customizes the component through
  // explicitly supported CSS custom properties.
  //
  // It does not need to target the component's
  // internal HTML elements.
  //
  // This provides predictable customization while
  // preserving component style encapsulation.
  
  // ============================================================
  // EXAMPLE 7: GLOBAL STYLES AND EMULATED
  // Domain: HealthTech
  // ============================================================
  
  @Component({
    selector: 'med-global-style-demo',
  
    template: '',
  
    styles: `
      .demo-medical-heading {
        font-size: 24px;
        font-weight: bold;
      }
    `,
  
    encapsulation: ViewEncapsulation.None
  })
  export class MedicalGlobalStyleDemoComponent {}
  
  @Component({
    selector: 'med-appointment-summary',
  
    template: `
      <section>
        <h2 class="demo-medical-heading">
          Appointment Summary
        </h2>
  
        <p>Specialty: Cardiology</p>
        <p>Status: Confirmed</p>
      </section>
    `,
  
    styles: `
      .demo-medical-heading {
        color: #2563eb;
      }
    `,
  
    encapsulation: ViewEncapsulation.Emulated
  })
  export class AppointmentSummaryComponent {}
  
  @Component({
    selector: 'med-styling-dashboard',
  
    imports: [
      MedicalGlobalStyleDemoComponent,
      AppointmentSummaryComponent
    ],
  
    template: `
      <med-global-style-demo />
      <med-appointment-summary />
    `
  })
  export class MedicalStylingDashboardComponent {}
  
  // Expected appearance:
  //
  // Appointment Summary:
  // Blue.
  // Bold.
  // Font size: 24px.
  //
  // The scoped component rule provides the colour.
  //
  // The global rule provides the font size and weight.
  //
  // Both rules can affect the same element because
  // Emulated encapsulation does not block global CSS.
  //
  // The style-only component is used for illustration.
  // In an actual application, global styles would
  // normally be organized in a global stylesheet.
  
  // ============================================================
  // EXPERIMENTAL ENCAPSULATION MODE
  // ============================================================
  
  // The following example is intentionally commented out.
  //
  // ExperimentalIsolatedShadowDom is available only
  // in Angular versions that expose this experimental API.
  //
  // @Component({
  //   selector: 'experimental-isolated-widget',
  //
  //   template: '<h2>Isolated Widget</h2>',
  //
  //   styles: `
  //     h2 {
  //       color: purple;
  //     }
  //   `,
  //
  //   encapsulation:
  //     ViewEncapsulation.ExperimentalIsolatedShadowDom
  // })
  // export class ExperimentalWidgetComponent {}
  //
  // This mode uses native Shadow DOM while preventing
  // Angular-managed external shared styles from being
  // automatically added to the component's shadow root.
  //
  // Evaluate API stability before using it in production.
  
  // ============================================================
  // COMMON MISTAKES
  // ============================================================
  
  // Mistake 1:
  // Disabling encapsulation unnecessarily.
  //
  // encapsulation: ViewEncapsulation.None
  //
  // This is valid Angular configuration, but it should
  // not be used simply to overcome every styling issue.
  
  // ------------------------------------------------------------
  
  // Mistake 2:
  // Depending on Angular-generated attributes.
  //
  // .title[_ngcontent-c123] {
  //   color: red;
  // }
  //
  // These generated attributes are internal implementation
  // details and are not stable application selectors.
  
  // ------------------------------------------------------------
  
  // Mistake 3:
  // Using ::ng-deep to style another component's internals.
  //
  // :host ::ng-deep .internal-title {
  //   color: red;
  // }
  //
  // Angular discourages new use of this mechanism.
  //
  // Prefer CSS custom properties, intentional styling APIs
  // or other supported customization mechanisms.
  
  // ------------------------------------------------------------
  
  // Mistake 4:
  // Assuming Shadow DOM blocks all inherited CSS.
  //
  // Some CSS properties and custom properties can still
  // pass through the shadow host.
  
  // ------------------------------------------------------------
  
  // Mistake 5:
  // Assuming View Encapsulation is a security mechanism.
  //
  // Encapsulation controls styling boundaries.
  //
  // It does not implement authentication, authorization
  // or sensitive data protection.