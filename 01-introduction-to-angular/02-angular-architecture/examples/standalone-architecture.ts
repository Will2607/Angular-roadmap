/**
 * Standalone architecture reference for a wholesale order desk.
 *
 * This is the shape current Angular uses for new applications:
 * standalone components, an application config, provideRouter,
 * and bootstrapApplication. Since Angular 19 a component, directive,
 * or pipe is standalone by default, so the standalone flag is omitted.
 *
 * The classes are gathered in one file so the relationships can be
 * read together. A production desk would split them into their own
 * files. This reference is not an application: nothing calls
 * startOrderDesk(), and there is no host page.
 *
 * The traditional registration of the same desk is in
 * ngmodule-architecture.ts.
 */

import { ApplicationConfig, Component, Directive, inject, input, Service } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterLink, RouterOutlet, Routes } from '@angular/router';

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
// Service. Shared order book and the release rule.
// @Service() is shorthand for @Injectable({ providedIn: 'root' }):
// one instance for the whole application. Older code uses the longer form.
// ---------------------------------------------------------------------------

@Service()
export class OrderDesk {
  /** Orders the queue and the detail panel are both allowed to see. */
  listOpenOrders(): SalesOrder[] {
    // A production desk would request this list from the order API.
    return OPEN_ORDERS;
  }

  findOrder(id: string): SalesOrder | undefined {
    return OPEN_ORDERS.find((order) => order.id === id);
  }

  /**
   * The release policy lives here so every screen applies the same one.
   * A template may display the result. It does not reimplement the check.
   */
  canRelease(order: SalesOrder): boolean {
    return order.status === 'picked' && order.total > 0;
  }

  release(id: string): void {
    const order = this.findOrder(id);

    if (order === undefined || !this.canRelease(order)) {
      return;
    }

    // A production desk would send a command to the API, then refresh state.
    order.status = 'released';
  }
}

// ---------------------------------------------------------------------------
// Attribute directive. Behavior attached to an element that already
// belongs to a component template. The card owns the markup.
// What the marker does to its host element is a directive concern;
// the selector is what architecture needs to show.
// ---------------------------------------------------------------------------

@Directive({
  selector: '[appOverdue]',
})
export class OverdueDirective {}

// ---------------------------------------------------------------------------
// Order card. Renders one order supplied by its parent.
// It does not inject OrderDesk and it does not decide release.
// ---------------------------------------------------------------------------

@Component({
  selector: 'order-summary',
  // The template's compilation scope is this array.
  // CurrencyPipe and DatePipe format values. OverdueDirective attaches behavior.
  imports: [CurrencyPipe, DatePipe, OverdueDirective],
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
  /** The parent view supplies the order. The template reads the current value with order(). */
  readonly order = input.required<SalesOrder>();
}

// ---------------------------------------------------------------------------
// Queue page. Coordinates the list. The card remains responsible for display.
// ---------------------------------------------------------------------------

@Component({
  selector: 'order-queue',
  imports: [OrderSummary, RouterLink],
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

  // Incorrect: constructing the service bypasses the injector.
  // The detail page would then hold a different order book.
  // private readonly desk = new OrderDesk();

  release(order: SalesOrder): void {
    this.desk.release(order.id);
  }
}

// ---------------------------------------------------------------------------
// Detail page. The route orders/:orderId is what identifies the order.
// Reading the id from the activated route belongs to routing; the sample
// uses an id that exists in the book so the dependency is visible.
// ---------------------------------------------------------------------------

@Component({
  selector: 'order-detail',
  imports: [OrderSummary, RouterLink],
  template: `
    <a routerLink="/orders">Back to the queue</a>
    @if (order) {
      <order-summary [order]="order" />
    }
  `,
})
export class OrderDetail {
  private readonly desk = inject(OrderDesk);
  readonly order = this.desk.findOrder('SO-10482');
}

// ---------------------------------------------------------------------------
// Shell. Stays on screen. The outlet is where the router places a page.
// ---------------------------------------------------------------------------

@Component({
  selector: 'order-app',
  imports: [RouterOutlet, RouterLink],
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
// Routes. The URL selects a page component. The shell stays.
// ---------------------------------------------------------------------------

export const orderRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'orders' },
  { path: 'orders', component: OrderQueue },
  { path: 'orders/:orderId', component: OrderDetail },
  // A route may defer loading a standalone component until the URL is opened.
  // The target file is intentionally not part of this lesson.
  // {
  //   path: 'reports',
  //   loadComponent: () => import('./order-reports').then((module) => module.OrderReports),
  // },
];

/**
 * Providers for the application injector.
 * provideRouter installs the router and this route table.
 * OrderDesk does not need a listing: @Service() already provides it.
 */
export const orderAppConfig: ApplicationConfig = {
  providers: [provideRouter(orderRoutes)],
};

/**
 * Application entry. A real main.ts calls this against a document that
 * contains <order-app></order-app>. This file never calls it.
 */
export function startOrderDesk() {
  return bootstrapApplication(OrderApp, orderAppConfig);
}
