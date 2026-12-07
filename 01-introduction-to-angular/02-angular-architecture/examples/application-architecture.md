# Application architecture: a wholesale order desk

This note applies the architecture lesson to one product. It is a reading guide for the two code references beside it:

- [`standalone-architecture.ts`](./standalone-architecture.ts) — the same desk, registered in the current standalone style.
- [`ngmodule-architecture.ts`](./ngmodule-architecture.ts) — the same desk, registered in the traditional NgModule style.

The files are educational references. They are collected into one file each so the relationships can be read in a single pass. A production desk splits them across files. Nothing here is an application to compile or run.

## The product

Northwind Supply runs a desk for warehouse clerks. Each morning the clerk opens the queue of sales orders, inspects one order, and releases the orders that the warehouse has already picked. A supervisor opens the same order from a link. Finance owns the release rule: an order can be released only when it is picked and its total is greater than zero.

Those sentences already assign the architectural roles. The queue, the detail, and the order card are regions of the interface. The release rule and the order book are shared by every region and by the supervisor. The address of an order is a URL, because the supervisor’s link has to mean something tomorrow morning.

## The roles on this desk

| Role | Type in the references | What it is responsible for |
| --- | --- | --- |
| Shell | `OrderApp` | The header and the outlet. It stays in place while the clerk moves between the queue and a detail. |
| Queue page | `OrderQueue` | Asks the desk for open orders, composes one card per order, and forwards a release action. |
| Detail page | `OrderDetail` | Shows the single order identified by the URL. |
| Order card | `OrderSummary` | Renders one order. It does not fetch the book and it does not apply the release rule. |
| Overdue marker | `OverdueDirective` | A behavior attached to an element the card already owns. |
| Money and dates | `CurrencyPipe`, `DatePipe` | Display transformations used inside the card’s template. |
| Back office | `OrderDesk` | The order book, the release rule, and the release action. One shared instance. |
| Reception | The route table | `/orders` selects the queue. `/orders/:orderId` selects the detail. |

`OrderSummary` receives the order from its parent. `OrderQueue` and `OrderDetail` obtain orders by injecting `OrderDesk`. That split is the whole collaboration: down the tree for view data, through the injector for the shared book.

## What happens when a clerk opens the desk

```mermaid
flowchart TB
  app[OrderApp shell]
  outlet[Router outlet]
  queue[OrderQueue]
  detail[OrderDetail]
  summary[OrderSummary]
  desk[OrderDesk]

  app --> outlet
  outlet -->|path orders| queue
  outlet -->|path orders/:orderId| detail
  queue --> summary
  queue -->|injects| desk
  detail -->|injects| desk
```

The outlet hosts one page at a time. The arrows from the outlet are the router’s choice, not two pages rendered together. Both pages inject the same `OrderDesk`.

1. The browser loads one document. The host element matches the `order-app` selector.
2. Startup creates the application injector, creates `OrderApp`, and renders the shell. The header link and the outlet are now on screen.
3. The URL is `/orders`. The router places `OrderQueue` in the outlet.
4. `OrderQueue` injects `OrderDesk` and asks for the open orders. It receives the application-wide instance, the same instance a detail page will receive later.
5. The queue template creates an `OrderSummary` for each order and passes that order in. The card’s template shows the customer, the status, a currency total, and a date. The overdue directive is attached to the date line. The pipes format values. They do not decide whether the order may be released.
6. The clerk activates Release on SO-10488, the picked order. The template reports the action to `OrderQueue`. The queue calls `OrderDesk.release`. The service finds the order, applies `canRelease`, and changes the status. The card shows the new status because it renders the order it was given. The queue never contained a copy of the rule.
7. The clerk opens SO-10482. A router link changes the URL to `/orders/SO-10482`. The document is not reloaded. `OrderApp` remains. The router replaces the queue with `OrderDetail`.
8. The detail injects `OrderDesk` again and asks for that order. Because the injector returns the shared instance, the detail sees the book the queue was just working with, including the release from the previous step.
9. A refresh loads the same document and the router reads the URL again. The detail returns. The address, not a field inside the queue, is what made that possible.

Step 6 is the separation to watch. The template reported an action. The page component forwarded it. The service decided. The pipe formatted money before and after, with no knowledge of the rule.

## Where the two styles diverge

The runtime story above is identical in both files. Registration is not.

| Question | Standalone file | NgModule file |
| --- | --- | --- |
| How the application starts | `bootstrapApplication(OrderApp, orderAppConfig)` | `platformBrowser().bootstrapModule(OrderDeskModule)` |
| Who names the root component | The call to `bootstrapApplication` | The `bootstrap` list of `OrderDeskModule` |
| How `OrderSummary` is allowed to use a pipe and the overdue directive | Its own `imports` array | Both are visible because `OrderQueueModule` declares them and imports `CommonModule` |
| How the shell is allowed to use the outlet and links | `OrderApp` imports `RouterOutlet` and `RouterLink` | `OrderDeskModule` imports `RouterModule.forRoot` |
| How the pages are allowed to use links | `OrderQueue` and `OrderDetail` import `RouterLink` | `OrderQueueModule` imports `RouterModule` |
| Where the route table is installed | `provideRouter` in the application config | `RouterModule.forRoot` on the root module |
| How a component is marked | Standalone is the default, so the flag is omitted | `standalone: false`, required since Angular 19 |
| Where `OrderDesk` is registered | `@Service` on the class | The same `@Service` marker. A module-wide service would instead be listed in `providers` |

A few boundaries are easy to miss when comparing the files.

`OrderSummary` is not exported by `OrderQueueModule`. The queue and the detail use it in their templates, and they are declared in that same module, so they can already see it. Exporting is how some other module’s templates would be granted access. The router does not need the export. It needs the component classes in the route table, and it needs those components declared by a module the application actually imports. `OrderDeskModule` imports `OrderQueueModule` for that reason.

`BrowserModule` appears only on the root module. It prepares a browser application and re-exports `CommonModule`. The feature module imports `CommonModule` itself. Importing `BrowserModule` a second time, from the feature, is commented in the NgModule file as the traditional mistake it is.

`OrderDesk` looks the same in both files on purpose. An application-wide service is registered with the root injector, not with a component’s `imports` and not, by requirement, with an NgModule. The architecture styles differ in how templates find their components, directives, and pipes, and in which function starts the application. They do not differ in the idea of a shared order book.

## What this desk deliberately leaves out

The references stop at the architectural outline. A finished desk would also read the order id from the active route, request the book from an API, and define what the overdue directive does to its host element. Those are the subjects of routing, data access, and directives. Putting them here would bury the roles under implementation. The comments in the TypeScript files mark the seams where that later work attaches.
