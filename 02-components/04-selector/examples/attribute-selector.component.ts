/**
 * An appointment action applied to a native button.
 *
 * Domain: HealthTech. The control stays a real button so it keeps
 * the platform behavior of a button: keyboard activation, the button
 * role, and attributes such as type and aria-label.
 *
 * Usage in a parent template:
 * <button med-appointment-action type="button"></button>
 *
 * The selector matches the attribute, on any element that carries it.
 * The template is rendered inside the host button. The label below is
 * static. This example does not handle clicks.
 *
 * A forgotten import does not produce an unknown-element error.
 * `button` is a known HTML element. Angular does not report an error
 * for a custom attribute that matches no component, so the control
 * remains an ordinary button and this view is never created.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: '[med-appointment-action]',
  template: '<span>Request appointment</span>',
})
export class AppointmentAction {}
