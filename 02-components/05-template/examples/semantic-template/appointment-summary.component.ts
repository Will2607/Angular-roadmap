/**
 * An appointment summary whose template is semantic HTML.
 *
 * Domain: HealthTech. The view is a static appointment card for a
 * clinic schedule. appointment-summary.component.html holds the
 * structure: a section, a header, a heading, a description list,
 * a time, and a paragraph.
 *
 * The heading is an h2 because this region sits under a page title.
 * The template contributes to the document outline. It does not
 * restart that outline at h1 on every card.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'med-appointment-summary',
  templateUrl: './appointment-summary.component.html',
})
export class AppointmentSummary {}
