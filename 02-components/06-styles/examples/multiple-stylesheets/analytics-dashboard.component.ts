/**
 * An analytics dashboard with two external stylesheets.
 *
 * Domain: data and analytics. styleUrls takes an array of paths,
 * one for visual rules and one for layout. styleUrl takes a single
 * string and cannot express this pair. The compiler rejects setting
 * both properties.
 *
 * Both files are relative to this component. Their rules are styles
 * of this component. Equal-specificity conflicts follow the CSS
 * cascade, including source order of the files in the array.
 *
 * Two files can separate responsibilities. They can also hide a
 * conflict that one file would have made obvious. This dashboard is
 * small enough that the split is only an illustration.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'analytics-dashboard',
  templateUrl: './analytics-dashboard.component.html',
  styleUrls: [
    './analytics-dashboard.component.css',
    './analytics-dashboard-layout.css',
  ],
})
export class AnalyticsDashboard {}
