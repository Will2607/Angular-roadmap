/**
 * Standalone and NgModule-based components, side by side.
 *
 * Domain notes sit on each example. Every component uses static text.
 * A TypeScript import makes a class name visible to this file. The
 * `imports` array, used only where one template depends on another
 * component or on an NgModule, is the Angular compilation scope.
 * Those two imports are not the same mechanism.
 *
 * Incorrect samples are comments. The classes below them are valid.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component, NgModule } from '@angular/core';

/*
 * Example 1. Explicit standalone component.
 * Domain: FinTech.
 *
 * `standalone: true` says this component carries its own compilation
 * scope. It is not listed in an NgModule `declarations` array.
 * The selector names the host, the template is the view source, and
 * the class is the component. Writing `true` restates the default
 * used since Angular 19. It is still valid. It is not deprecated.
 * Older files often set it because, before Angular 19, omission meant
 * the component was not standalone.
 */
@Component({
  selector: 'fin-transaction-summary',
  standalone: true,
  template: `
    <article>
      <h2>Transaction TRX-20481</h2>
      <p>EUR 420.00</p>
      <p>Settled</p>
    </article>
  `,
})
export class TransactionSummary {}

/*
 * Example 2. Modern default.
 * Domain: artificial intelligence.
 *
 * The metadata does not set `standalone`. Since Angular 19 that
 * omission means the component is standalone. The same source, on
 * Angular 14 through 18, would not have been standalone, because the
 * property defaulted to false and the component belonged in an
 * NgModule declaration.
 */
@Component({
  selector: 'ai-model-status',
  template: `
    <article>
      <h2>Atlas Forecast</h2>
      <p>Version 4.2</p>
      <p>Operational</p>
    </article>
  `,
})
export class ModelStatus {}

/*
 * Example 3. NgModule-based component.
 * Domain: HealthTech.
 *
 * `standalone: false` is required in modern Angular before a
 * component can appear in `declarations`. The declaration makes the
 * component a member of AppointmentSummaryModule. `exports` makes
 * that member available to any standalone component or NgModule that
 * imports AppointmentSummaryModule. Without `exports`, the component
 * stays inside this module.
 */
@Component({
  selector: 'med-appointment-summary',
  standalone: false,
  template: `
    <article>
      <h2>Appointment APT-5521</h2>
      <p>Cardiology</p>
      <p>Confirmed</p>
    </article>
  `,
})
export class AppointmentSummary {}

@NgModule({
  declarations: [AppointmentSummary],
  exports: [AppointmentSummary],
})
export class AppointmentSummaryModule {}

/*
 * Example 4. One standalone component composed inside another.
 * Domain: enterprise SaaS.
 *
 * SubscriptionStatus is standalone because the property is omitted.
 * SubscriptionOverview lists it in `imports`, so the overview template
 * may use the saas-subscription-status element. No NgModule declares
 * either class. There is no input, output, or shared service here.
 * Composition is only the parent template hosting the child.
 */
@Component({
  selector: 'saas-subscription-status',
  template: `
    <p>Active</p>
  `,
})
export class SubscriptionStatus {}

@Component({
  selector: 'saas-subscription-overview',
  imports: [SubscriptionStatus],
  template: `
    <article>
      <h2>Operations plan</h2>
      <saas-subscription-status></saas-subscription-status>
    </article>
  `,
})
export class SubscriptionOverview {}

/*
 * Example 5. A standalone component consumes an NgModule.
 * Domain: HealthTech.
 *
 * ClinicDay does not import AppointmentSummary directly. That class
 * is not standalone. ClinicDay imports AppointmentSummaryModule, which
 * exports AppointmentSummary. The template can then use the selector.
 * This is how a new standalone view reuses a component that still
 * lives in an existing module.
 */
@Component({
  selector: 'med-clinic-day',
  imports: [AppointmentSummaryModule],
  template: `
    <section>
      <h2>North clinic, 12 March 2027</h2>
      <med-appointment-summary></med-appointment-summary>
    </section>
  `,
})
export class ClinicDay {}

/*
 * Example 6. An NgModule consumes a standalone component.
 * Domain: cybersecurity.
 *
 * SecurityStatus is standalone. It is listed in the module `imports`
 * array, not in `declarations`. OperationsConsole sets
 * `standalone: false` and is declared by the module. Because the
 * module imports SecurityStatus, the console template may use
 * sec-security-status. A standalone component in `declarations`
 * is a compiler error.
 */
@Component({
  selector: 'sec-security-status',
  template: `
    <article>
      <h2>Identity review SEC-441</h2>
      <p>Review required</p>
    </article>
  `,
})
export class SecurityStatus {}

@Component({
  selector: 'sec-operations-console',
  standalone: false,
  template: `
    <section>
      <h2>Operations console</h2>
      <sec-security-status></sec-security-status>
    </section>
  `,
})
export class OperationsConsole {}

@NgModule({
  imports: [SecurityStatus],
  declarations: [OperationsConsole],
})
export class SecurityOperationsModule {}

/*
 * Example 7. Common mistakes. Every block below is commented.
 *
 * Mistake: a standalone component is placed in declarations.
 * Since Angular 19, ModelStatus is standalone because it omits the
 * flag. The compiler reports that a standalone component cannot be
 * declared in an NgModule and asks whether it should be imported
 * instead (NG6008).
 *
 * @NgModule({
 *   declarations: [ModelStatus],
 * })
 * export class ModelStatusModule {}
 *
 * Corrected: import the standalone component.
 *
 * @NgModule({
 *   imports: [ModelStatus],
 * })
 * export class ModelStatusModule {}
 */

/*
 * Mistake: `imports` is set on a component that is not standalone.
 * Framework error NG2010: `imports` is only valid on a standalone
 * component. AppointmentSummary is standalone: false, so its template
 * dependencies belong on AppointmentSummaryModule, not on the class.
 *
 * @Component({
 *   selector: 'med-appointment-summary',
 *   standalone: false,
 *   imports: [SubscriptionStatus],
 *   template: '<saas-subscription-status></saas-subscription-status>',
 * })
 * export class AppointmentSummary {}
 *
 * Corrected: keep the component in the module and import the
 * standalone dependency from that module.
 *
 * @NgModule({
 *   imports: [SubscriptionStatus],
 *   declarations: [AppointmentSummary],
 *   exports: [AppointmentSummary],
 * })
 * export class AppointmentSummaryModule {}
 */

/*
 * Mistake: a standalone component imports a non-standalone component
 * directly. Framework error NG2011: the component appears in
 * `imports` but is not standalone and cannot be imported directly.
 * Import the NgModule that exports it.
 *
 * @Component({
 *   selector: 'med-clinic-day',
 *   imports: [AppointmentSummary],
 *   template: '<med-appointment-summary></med-appointment-summary>',
 * })
 * export class ClinicDay {}
 *
 * Corrected: imports: [AppointmentSummaryModule]
 */

/*
 * Mistake: "standalone" is read as "this component has no dependencies."
 * That is a misconception, not a compiler error. SubscriptionOverview
 * is standalone and still depends on SubscriptionStatus. The
 * dependency is written in `imports`. Standalone also does not mean
 * the component runs outside Angular, rejects services, cannot talk
 * to other components, or must hold the whole application.
 */

/*
 * Mistake: a standalone component is treated as incompatible with
 * NgModules. SecurityOperationsModule imports SecurityStatus. The two
 * styles are meant to be used together during a migration.
 */

/*
 * Mistake: a component is declared in an NgModule without
 * `standalone: false` on a current Angular version. Omission means
 * standalone, so this is the same NG6008 failure as the first mistake.
 *
 * @Component({
 *   selector: 'med-appointment-summary',
 *   template: '<p>Confirmed</p>',
 * })
 * export class AppointmentSummary {}
 *
 * @NgModule({
 *   declarations: [AppointmentSummary],
 * })
 * export class AppointmentSummaryModule {}
 *
 * Corrected: set standalone: false on the component, then declare it.
 */
