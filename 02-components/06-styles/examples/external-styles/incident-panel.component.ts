/**
 * A security incident panel with one external stylesheet.
 *
 * Domain: cybersecurity. styleUrl names the CSS file beside this
 * class. The path is relative to this file, which is why the HTML
 * and the CSS are colocated. It is not a URL the browser requests
 * when the page opens.
 *
 * In a typical compiled application, Angular emits these styles with
 * the component's JavaScript. Rendering includes them, including when
 * the component is loaded later. This repository does not perform that
 * build.
 *
 * Severity is written as text in the template. The stylesheet does not
 * use color as the only signal.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'sec-incident-panel',
  templateUrl: './incident-panel.component.html',
  styleUrl: './incident-panel.component.css',
})
export class IncidentPanel {}
