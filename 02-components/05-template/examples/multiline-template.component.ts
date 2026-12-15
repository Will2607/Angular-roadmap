/**
 * A transaction summary with a multiline inline template.
 *
 * Domain: FinTech. The view lists a settled SEPA transfer. The facts
 * are static text in the template. They are not class fields, and this
 * lesson does not bind them.
 *
 * The value of `template` is a TypeScript template literal, delimited
 * by backticks. Backticks may contain newlines, so the HTML can be
 * indented. Single-quoted and double-quoted strings cannot contain an
 * unescaped newline.
 *
 * A `${...}` placeholder in a template literal is JavaScript
 * interpolation. It runs when the literal is evaluated. This template
 * deliberately contains none. Angular's own interpolation, written with
 * double braces, is a later topic and is not used here.
 *
 * Several elements still fit in the class file. A longer page template
 * is easier to maintain in an HTML file named by `templateUrl`.
 *
 * Educational reference. Not a runnable application.
 * This file was not compiled.
 */

import { Component } from '@angular/core';

@Component({
  selector: 'fin-transaction-summary',
  template: `
    <article>
      <h2>Transaction summary</h2>
      <dl>
        <dt>Reference</dt>
        <dd>TRX-20481</dd>
        <dt>Amount</dt>
        <dd>1,250.00</dd>
        <dt>Currency</dt>
        <dd>EUR</dd>
        <dt>Status</dt>
        <dd>Settled</dd>
        <dt>Payment method</dt>
        <dd>SEPA credit transfer</dd>
      </dl>
    </article>
  `,
})
export class TransactionSummary {}
