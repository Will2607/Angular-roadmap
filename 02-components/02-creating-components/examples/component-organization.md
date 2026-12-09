# Organizing components in an application

Creating a component includes deciding where it lives. The Angular style guide asks you to organize a project by feature areas, to keep a component's TypeScript, template, and styles together, and to avoid directories that exist only to gather one kind of code. This note applies that advice to a distributor's back office. It is an introduction to placement. It does not cover routing or loading features on demand.

The examples use the current default file names (`order-summary.ts`) so the trees match what the CLI writes in a new workspace. This lesson's own code samples keep the repository's `.component.` filenames. Either layout can follow the same feature folders. The folder is the decision. The suffix is a separate naming choice, described in the lesson.

## A feature is a reason the business has a screen

An operations product for a wholesaler tends to grow around the same nouns the staff already use.

**Orders** are the work of the warehouse desk: the queue, one order's card, and the detail a supervisor opens.

**Payments** are the money side of that work: taking a payment and showing the receipt.

**Accounts** are the customers: a short summary on the desk, and a fuller account page for credit and branches.

**Products** are the catalog: a list the buyer searches, and one product's detail.

**Dashboards** are the screens that arrange those regions for a role. The morning desk is one dashboard. A finance overview is another. A dashboard component usually contains the others. It rarely owns their markup.

Each of those is a feature area. A component belongs to the feature whose region it renders. The order card belongs to orders even when a dashboard is the screen that shows it. The dashboard imports the card. It does not become the card's folder.

## Feature folders

A layout that follows the style guide groups each area, and groups each component's files inside it:

```text
src/app/
├── orders/
│   ├── order-list/
│   │   ├── order-list.ts
│   │   ├── order-list.html
│   │   ├── order-list.css
│   │   └── order-list.spec.ts
│   ├── order-summary/
│   │   ├── order-summary.ts
│   │   ├── order-summary.html
│   │   └── order-summary.css
│   └── order-detail/
│       └── order-detail.ts
├── payments/
│   ├── payment-form/
│   │   └── payment-form.ts
│   └── payment-receipt/
│       └── payment-receipt.ts
├── accounts/
│   ├── account-summary/
│   │   └── account-summary.ts
│   └── account-detail/
│       └── account-detail.ts
├── products/
│   ├── product-list/
│   │   └── product-list.ts
│   └── product-detail/
│       └── product-detail.ts
└── dashboards/
    └── operations-dashboard/
        └── operations-dashboard.ts
```

The trees are abbreviated where the lesson only needs the component file. A real generation also writes the template, the stylesheet, and the spec unless you skipped them.

The responsibilities stay narrow.

| Component | Feature | Responsibility |
| --- | --- | --- |
| `OrderList` | Orders | The queue of orders on the desk. |
| `OrderSummary` | Orders | One order's reference, customer, and status. |
| `OrderDetail` | Orders | The single order a supervisor opens. |
| `PaymentForm` | Payments | Collecting a payment against an order. |
| `PaymentReceipt` | Payments | The confirmation after that payment. |
| `AccountSummary` | Accounts | The short account card. |
| `AccountDetail` | Accounts | The fuller account page. |
| `ProductList` | Products | The catalog the buyer searches. |
| `ProductDetail` | Products | One catalog item. |
| `OperationsDashboard` | Dashboards | Arranging the regions of the morning shift. |

`OperationsDashboard` is a parent. Its template contains selectors such as `app-order-list` and `app-account-summary`. The classes it renders stay in their own features. Creation of the dashboard does not move those files.

## Names and placement stay consistent

A reader should be able to predict the files from the class. `PaymentReceipt` lives in `payments/payment-receipt/` and, under the current CLI default, the file is `payment-receipt.ts`. The selector uses the same words: `app-payment-receipt` when the project prefix is `app`. The template and the stylesheet use that same base name. The style guide states this directly: a component's TypeScript, template, and styles share one name, and the file name reflects the class.

Hyphens separate words in file names and selectors. PascalCase separates them in the class. The feature folder uses the business noun in the plural or in the form the team already says out loud (`orders`, `payments`, `accounts`). Mixing `order`, `Orders`, and `sales-order` for the same area makes the tree harder to search. Pick one form when the feature is created and keep it.

The component file sits with its template and styles, in the feature directory, not in a distant `templates` folder. The style guide also places the unit test beside the code it exercises. A `spec` file for the order card belongs in `orders/order-summary/`.

## One generic components directory

The other habit is to generate everything into a single folder named after the kind of code:

```text
src/app/components/
├── order-list.ts
├── order-summary.ts
├── order-detail.ts
├── payment-form.ts
├── payment-receipt.ts
├── account-summary.ts
├── account-detail.ts
├── product-list.ts
├── product-detail.ts
└── operations-dashboard.ts
```

The application still works. Angular cares about the class, the decorator, and the imports, not about the folder name. The cost shows up for the people who maintain the tree.

| Question | Feature folders | One `components` directory |
| --- | --- | --- |
| Where is the order card? | Under `orders`, next to the list and the detail. | Somewhere in a flat list of every region. |
| What does the folder name tell you? | The business area the files belong to. | Only that the files happen to be components. |
| Where does a payment change go? | Into `payments`. | Into the same directory as the catalog and the desk. |
| What happens as the product grows? | A crowded feature splits into smaller folders inside that feature. | The single directory becomes a long list of unrelated files. |
| What does the style guide recommend? | Organize by feature area. | Avoid directories based on the type of code, such as `components`. |

A type folder feels tidy on the first day, when there are four components. It scales by accumulating. Feature folders scale by splitting. When `orders` holds too many files, the next step is a folder inside `orders`, still about orders. The style guide's movie-theater example works the same way: show times and ticket purchase are features, and each feature contains the components that belong to it.

## What this organization does not do

A folder does not register a component. Creating `accounts/account-summary/` does not put the account card on the dashboard. The dashboard still imports the class and still writes the selector. The folder is for the people and the tools that browse the repository.

A feature folder is also not a requirement that every feature look identical on day one. A new area can start as one component file. The folder appears when the second file arrives, or immediately, if the team wants the CLI's default folder from the start. The principle is the grouping: related regions together, one region per component, file names that match the class.
