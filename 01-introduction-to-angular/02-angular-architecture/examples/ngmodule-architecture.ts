/**
 * NgModule architecture reference for a wholesale order desk.
 *
 * This is the traditional organization of an Angular application.
 * Official guidance recommends standalone building blocks for new code.
 * Use this file to read an existing NgModule application, and to see
 * what the standalone reference is replacing.
 *
 * Since Angular 19, components are standalone unless they opt out.
 * Every component and directive below sets standalone: false so that
 * an NgModule is allowed to declare it. Before Angular 19 that flag
 * defaulted to false and was usually omitted.
 *
 * The domain matches standalone-architecture.ts on purpose. Compare
 * registration, not the order book. This file is not an application:
 * nothing calls startOrderDeskModule(), and there is no host page.
 */

import { Component, Directive, inject, input, NgModule, Service } from '@angular/core';
import { CommonModule } from '@angular/common';
import { platformBrowser, BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';

// ---------------------------------------------------------------------------
// Domain model. Plain TypeScript. Not an Angular building block.
// ---------------------------------------------------------------------------

export interface SalesOrder {
  id: string;
  customer: string;
  status: 'open' | 'picked' | 'released';
  total: number;
  placedOn: string;
}

const OPEN_ORDERS: SalesOrder[] = [
  { id: 'SO-10482', customer: 'Harbor & Co.', status: 'open', total: 12840, placedOn: '2026-11-12' },
  { id: 'SO-10488', customer: 'Lumen Retail', status: 'picked', total: 860.5, placedOn: '2026-12-02' },
  { id: 'SO-10491', customer: 'Fieldstone Markets', status: 'open', total: 430, placedOn: '2026-12-05' },
];

// ---------------------------------------------------------------------------
// Service. Same application-wide marker as in the standalone style.
// @Service() registers OrderDesk with the root injector, which
// bootstrapModule creates as well. Listing the class in a module's
// providers array is the older alternative, used when the instance
// should be scoped to that module rather than shared by the whole desk.
// ---------------------------------------------------------------------------

@Service()
export class OrderDesk {
  listOpenOrders(): SalesOrder[] {
    // A production desk would request this list from the order API.
    return OPEN_ORDERS;
  }

  findOrder(id: string): SalesOrder | undefined {
    return OPEN_ORDERS.find((order) => order.id === id);
  }

  /** Shared policy. Screens call it. Templates do not restate it. */
  canRelease(order: SalesOrder): boolean {
    return order.status === 'picked' && order.total > 0;
  }

  release(id: string): void {
    const order = this.findOrder(id);

    if (order === undefined || !this.canRelease(order)) {
      return;
    }

    order.status = 'released';
  }
}

// ---------------------------------------------------------------------------
// Declared building blocks. The feature module below owns their
// compilation scope. They do not carry an imports array; adding one
// to a component declared by an NgModule is a compilation error.
// ---------------------------------------------------------------------------

@Directive({
  selector: '[appOverdue]',
  standalone: false,
})
export class OverdueDirective {}

@Component({
  selector: 'order-summary',
  standalone: false,
  // Incorrect here. This array belongs to a standalone component.
  // In this style OrderQueueModule is what makes CurrencyPipe, DatePipe,
  // and OverdueDirective visible to the template.
  // imports: [CurrencyPipe, DatePipe, OverdueDirective],
  template: `
    <article>
      <h2>{{ order().customer }}</h2>
      <p>{{ order().id }} · {{ order().status }}</p>
      <p appOverdue>{{ order().placedOn | date }}</p>
      <p>{{ order().total | currency }}</p>
    </article>
  `,
})
export class OrderSummary {
  /** Supplied by the parent view. The template reads the current value with order(). */
  readonly order = input.required<SalesOrder>();
}

@Component({
  selector: 'order-queue',
  standalone: false,
  template: `
    <section>
      <h1>Open orders</h1>
      @for (order of orders; track order.id) {
        <order-summary [order]="order" />
        <a [routerLink]="['/orders', order.id]">Open</a>
        <button type="button" (click)="release(order)">Release</button>
      }
    </section>
  `,
})
export class OrderQueue {
  private readonly desk = inject(OrderDesk);
  readonly orders = this.desk.listOpenOrders();

  // Incorrect: a private instance, invisible to OrderDetail.
  // private readonly desk = new OrderDesk();

  release(order: SalesOrder): void {
    this.desk.release(order.id);
  }
}

@Component({
  selector: 'order-detail',
  standalone: false,
  template: `
    <a routerLink="/orders">Back to the queue</a>
    @if (order) {
      <order-summary [order]="order" />
    }
  `,
})
export class OrderDetail {
  private readonly desk = inject(OrderDesk);

  /**
   * The route carries the id. Reading it from the activated route
   * belongs to routing. The sample id is in the shared book.
   */
  readonly order = this.desk.findOrder('SO-10482');
}

// ---------------------------------------------------------------------------
// Shell. Declared by the root module, because it is the bootstrap component.
// ---------------------------------------------------------------------------

@Component({
  selector: 'order-app',
  standalone: false,
  template: `
    <header>
      <a routerLink="/orders">Orders</a>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
})
export class OrderApp {}

// ---------------------------------------------------------------------------
// Routes. The table itself looks like the standalone table.
// RouterModule.forRoot installs it, where provideRouter would in new code.
// ---------------------------------------------------------------------------

export const orderRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'orders' },
  { path: 'orders', component: OrderQueue },
  { path: 'orders/:orderId', component: OrderDetail },
];

/**
 * Feature module. One compilation scope for the queue, the detail,
 * the card, and the overdue marker.
 *
 * Declarations in this module can use each other in templates, which
 * is why the pages can use <order-summary> and appOverdue without an
 * exports entry. exports is for templates in other modules.
 * The router does not use exports. It uses the class in the route
 * table, and the class must be declared by a module the root imports.
 */
@NgModule({
  declarations: [OrderSummary, OverdueDirective, OrderQueue, OrderDetail],
  imports: [
    // Template features such as date and currency pipes.
    CommonModule,
    // RouterLink in the templates of the declared pages.
    // forRoot stays on the root module. This is not a second router.
    RouterModule,
    // Incorrect: BrowserModule belongs to the root module only.
    // BrowserModule,
  ],
})
export class OrderQueueModule {}

/**
 * Root module. Bootstraps the shell and installs the router.
 * RouterModule.forRoot makes router-outlet and routerLink available
 * to OrderApp, and it registers the route table.
 * Importing OrderQueueModule brings the declared pages into the
 * application. Providers contributed here, and by imported modules,
 * are created eagerly at startup.
 */
@NgModule({
  declarations: [OrderApp],
  imports: [
    // Once, at the root. Re-exports CommonModule and sets up the browser.
    BrowserModule,
    RouterModule.forRoot(orderRoutes),
    OrderQueueModule,
  ],
  bootstrap: [OrderApp],
})
export class OrderDeskModule {}

/**
 * Traditional entry. A real main.ts calls this against a document that
 * contains <order-app></order-app>. This file never calls it.
 * The current entry, bootstrapApplication, is in the standalone reference.
 */
export function startOrderDeskModule() {
  return platformBrowser().bootstrapModule(OrderDeskModule);
}
