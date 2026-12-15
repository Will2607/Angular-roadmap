/**
 * Template mistakes, kept out of the compiler's way.
 *
 * Every incorrect snippet is commented out. The exported component
 * is a corrected model-status heading: one template string, no
 * templateUrl, no script, and no runtime-built markup.
 *
 * Labels used below:
 * - Syntax error: the TypeScript or the template text is illegal.
 * - Configuration error: the metadata does not point at one valid template.
 * - Maintainability issue: the code can be legal and still be a poor template.
 *
 * Nothing in this file was compiled.
 */

import { Component } from '@angular/core';

// Configuration error. template and templateUrl are alternatives.
// The component has one view, so the metadata names one source.
//
// @Component({
//   selector: 'commerce-product-details',
//   template: '<p>Northline tote</p>',
//   templateUrl: './product-details.component.html',
// })
// export class TwoTemplateSources {}
//
// Corrected: keep the external file and delete the inline string.
// templateUrl: './product-details.component.html'

// Configuration error. The path is resolved from the component file.
// A parent directory, a templates folder that does not exist, or a
// leading slash that assumes the server root will not find a sibling file.
//
// templateUrl: '../product-details.component.html'
// templateUrl: '/src/app/product-details.component.html'
//
// Corrected, when the HTML file sits beside the class:
// templateUrl: './product-details.component.html'

// Configuration error. The path is well formed and the file is absent.
// The compiler reads the file while compiling. A missing file is not
// an empty view.
//
// templateUrl: './missing-product.component.html'
//
// Corrected: point at the file that is actually colocated.
// templateUrl: './product-details.component.html'

// Syntax error. templateURL and html are not metadata fields.
// The fields are template and templateUrl. An unknown property on the
// object literal is rejected.
//
// @Component({
//   selector: 'ai-model-summary',
//   templateURL: '<h2>Model monitoring</h2>',
// })
// export class MisspelledTemplateProperty {}
//
// Corrected:
// template: '<h2>Model monitoring</h2>'

// Syntax error. A single-quoted or double-quoted string cannot contain
// a raw newline.
//
// template: '<article>
//   <h2>Transaction summary</h2>
// </article>'
//
// Corrected: one line in quotes, or a backtick literal for several lines.
// template: '<h2>Transaction summary</h2>'

// Syntax error. Concatenating quoted lines is easy to break with a
// missing operator or a quote that ends the string early. A template
// literal is the readable multiline form.
//
// template: '<article>'
//   '<h2>Transaction summary</h2>' +
// '</article>'
//
// Corrected:
// template: `
//   <article>
//     <h2>Transaction summary</h2>
//   </article>
// `

// Maintainability issue, and a false picture of rendering.
// The template string is source. It is not the host element and it is
// not a live DOM node. Compilation produces rendering instructions.
// Those instructions create DOM nodes inside the host at runtime.
//
// const view = document.createElement('article');
// template: view
//
// Corrected: describe the view as HTML text in template or templateUrl.

// Misuse. An external template is a fragment the compiler reads from a
// path relative to the component file. It is not a website the browser
// opens, and it is not a document with its own html and body. The API
// describes templateUrl as a path or URL to a template file. In an
// ahead-of-time application that value identifies source the build
// compiles. It does not navigate the user.
//
// templateUrl: 'https://shop.example/product'
//
// <!-- product-details.component.html written as a full document -->
// <!DOCTYPE html>
// <html>
//   <body><article>Northline tote</article></body>
// </html>
//
// Corrected: a fragment beside the component.
// templateUrl: './product-details.component.html'

// Syntax and language error. A template is not a place for arbitrary
// JavaScript. Template expressions are a restricted language. The
// expression guide disallows new, declarations, and bitwise operators.
// Assignment belongs only in event statements, which this lesson does
// not use. A backtick placeholder such as ${amount} is JavaScript
// interpolation of the string, not an Angular template feature.
//
// template: '<p>${new Date()}</p>'
//
// Corrected: write the static text, or leave dynamic text for a later lesson.
// template: '<p>Settled</p>'

// Unsupported syntax. Angular does not support a script element in a
// template. The compiler removes script elements, including namespaced
// forms. A template is trusted application source, and it is still not
// a script host.
//
// template: '<script>console.log("settled")</script>'
//
// Corrected: omit the script. Behavior belongs in the class, not in a
// script tag inside the view description.
// template: '<p>Settled</p>'

// Configuration error. A string assembled at runtime, after the
// application is compiled, is not a template the compiler has seen.
// Angular does not compile arbitrary strings when the page is running.
//
// function loadMarkup(): string {
//   return '<p>Settled</p>';
// }
//
// @Component({
//   selector: 'fin-transaction-summary',
//   template: loadMarkup(),
// })
// export class RuntimeTemplate {}
//
// Corrected: put the HTML in the source the compiler compiles.
// template: '<p>Settled</p>'

// Maintainability issue. A single-line or a short literal is appropriate
// for a heading. A product page, a long description list, and several
// nested regions stop being readable inside the class file. Move that
// HTML to a colocated file. There is no required line count.
//
// template: '<article>...many sections of a catalog page...</article>'
//
// Corrected for that size:
// templateUrl: './product-details.component.html'

// Maintainability issue. Copying the status paragraph into every
// overview duplicates the view. Compose the status component instead,
// and write its selector once in the overview template.
//
// template: `
//   <section>
//     <h2>Workspace subscription</h2>
//     <p>Active</p>
//   </section>
// `
//
// Corrected shape, in the overview template:
// <saas-subscription-status></saas-subscription-status>

@Component({
  selector: 'ai-model-status',
  template: '<h2>Model monitoring: Atlas Forecast</h2>',
})
export class ModelStatus {}
