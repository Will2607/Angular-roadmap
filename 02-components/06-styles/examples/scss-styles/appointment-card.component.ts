/**
 * An appointment card whose stylesheet is SCSS.
 *
 * Domain: HealthTech. The .scss file is Sass source, not CSS the
 * browser can apply directly. A real Angular build can preprocess
 * it when the project is configured for SCSS and Sass is available.
 * This repository has neither that configuration nor Sass installed.
 * The file is an educational source example.
 *
 * styleUrl still names one stylesheet. The extension tells a
 * compatible build which preprocessor to run. The metadata does not
 * itself compile Sass.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'med-appointment-card',
  templateUrl: './appointment-card.component.html',
  styleUrl: './appointment-card.component.scss',
})
export class AppointmentCard {}
