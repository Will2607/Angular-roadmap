/**
 * An AI model summary with a single-line inline template.
 *
 * Domain: an AI product operations console. The region is a heading
 * that identifies the model monitoring section for Atlas Forecast.
 *
 * `template` is a string. Angular's compiler reads that string as the
 * source description of the view. It does not insert the string into
 * the page as HTML. The selector `ai-model-summary` is the host a
 * parent writes. This template is what will be rendered inside that host.
 *
 * A single line is enough while the view is one element. A larger view
 * becomes difficult to read inside one quoted line.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'ai-model-summary',
  template: '<h2>Model monitoring: Atlas Forecast</h2>',
})
export class ModelSummary {}
