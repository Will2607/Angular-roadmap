/**
 * A product details region whose template lives in a neighboring file.
 *
 * Domain: e-commerce. The TypeScript file holds the class and the
 * metadata. The HTML file holds the view. `templateUrl` names that
 * file. The path is relative to this file's directory, which is why
 * the HTML file is colocated with this one.
 *
 * The path is not a browser address and not a route. In a typical
 * ahead-of-time build the compiler reads the HTML while compiling
 * and includes the result in the application JavaScript. The browser
 * does not request the HTML file when the page opens.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'commerce-product-details',
  templateUrl: './product-details.component.html',
})
export class ProductDetails {}
