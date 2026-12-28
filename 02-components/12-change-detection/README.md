
# 02.12. Change Detection

## 1. What is Change Detection?

Change Detection is the mechanism Angular uses to keep the user interface
synchronized with the current state of the application.

An Angular component contains data, and its template displays that data.

However, changing a JavaScript variable does not automatically modify the
HTML displayed by the browser.

Angular needs to determine:

- When the interface may need an update.
- Which components need to be checked.
- Which template values have changed.
- Which parts of the DOM need to be updated.

Change Detection is responsible for this synchronization.

### Real-world scenario: Digital banking

Imagine a banking application displaying the available balance of an account.

The initial state is:

- Available balance: $1,500

The customer receives a deposit of $300.

The application state changes:

- Available balance: $1,800

Angular must now update the value displayed on the screen.

The conceptual process is:

    Application state changes
              |
              v
    Angular receives an update notification
              |
              v
    Angular checks the relevant views
              |
              v
    Angular identifies changed template values
              |
              v
    Angular updates the necessary DOM elements

Without this synchronization, the application could contain the correct
balance internally while the customer continues seeing an outdated value.

---

## 2. Checking a component vs updating the DOM

These are two different operations.

Checking a component means evaluating its template expressions to determine
whether their values have changed.

Updating the DOM means modifying the actual HTML elements displayed by
the browser when necessary.

Consider the following template:

```html
<h2>{{ customerName }}</h2>
<p>Balance: {{ balance }}</p>
<p>Currency: {{ currency }}</p>
```

Suppose only the balance changes.

Angular may evaluate all three bindings when checking this view, but it
only needs to update the DOM content associated with the balance.

The customer name and currency remain unchanged.

A component being checked does not necessarily mean that its entire
template is recreated or that its DOM elements are replaced.

Angular normally updates the specific bindings that require changes.

---

## 3. How Change Detection works

Angular applications are composed of components organized into a tree.

Consider a financial management platform:

    AppComponent
    |
    |-- HeaderComponent
    |
    |-- DashboardComponent
    |   |
    |   |-- AccountBalanceComponent
    |   |-- TransactionsComponent
    |   |-- SpendingChartComponent
    |
    |-- NotificationPanelComponent
    |
    |-- FooterComponent

When change detection runs, Angular determines which views in this
hierarchy need to be refreshed.

Depending on the application's configuration and component strategies,
Angular can evaluate some views and skip others.

For example, if the customer receives a new notification, it may be
unnecessary to check the entire account dashboard.

Avoiding unnecessary checks becomes particularly important in applications
containing hundreds or thousands of components.

### Important distinction

Angular does not continuously monitor every JavaScript property.

It needs an appropriate mechanism to determine when change detection
should run and which views may require an update.

---

## 4. Scheduling and component strategies

To understand Angular Change Detection correctly, two separate concepts
must be understood.

### Scheduling

Scheduling determines when Angular should perform change detection.

Examples of update notifications include:

- An Angular template event.
- A change to a signal consumed by a template.
- An explicit call to markForCheck().
- An asynchronous value received through AsyncPipe.

### Change detection strategy

The component strategy helps determine whether a component's view should
be checked when Angular processes the component tree.

In other words:

| Concept | Question it answers |
| --- | --- |
| Scheduling | When should Angular perform change detection? |
| Component strategy | Which views need to be checked? |
| DOM update | Which displayed values need to change? |

Understanding this distinction is essential when working with modern
Angular applications.

---

## 5. ChangeDetectionStrategy

Angular allows developers to configure a component's change detection
strategy through the @Component decorator.

The available strategies depend on the Angular version.

| Angular version | Strategy used when omitted |
| --- | --- |
| Angular 21 and earlier | Default |
| Angular 22 and later | OnPush |

Angular 22 also introduced the Eager name for the traditional Default
strategy.

The Default enum member is now deprecated in favor of Eager.

### Modern Angular

```typescript
@Component({
  selector: 'app-account-balance',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<p>Account balance</p>'
})
export class AccountBalanceComponent {}
```

In Angular 22 and later, explicitly specifying OnPush is optional because
it is already the default strategy.

It can still be useful to include it when communicating the intended
behavior of a component.

---

## 6. Default / Eager Change Detection

Eager is the modern name for Angular's traditional Default strategy.

A component using Eager is generally checked whenever a change detection
traversal reaches it.

Angular does not require the component to receive a new input reference
or have its own specific update notification before checking it in
such a traversal.

### Real-world scenario: E-commerce

Consider an online store containing:

- A search bar.
- A product catalog.
- A shopping cart.
- A customer profile.
- A recommendation section.

During a broad change detection traversal, Eager components that Angular
reaches can be checked even when the interaction originated elsewhere.

For example, adding a product to the shopping cart may cause Angular to
evaluate other reachable Eager components.

Their rendered content might not change, but checking their templates
still has a computational cost.

### Advantages

- Straightforward behavior.
- Easier compatibility with some older Angular codebases.
- Can accommodate existing components that use mutable state.

### Disadvantages

- May perform checks that are not necessary.
- Expensive template calculations may execute repeatedly.
- Broad traversals can become costly in large component trees.

### Important clarification

Eager does not mean that Angular continuously checks the application.

Change detection must still be triggered or scheduled.

In addition, an Eager component inside a skipped OnPush subtree is not
guaranteed to be checked during that traversal.

Using Eager also does not eliminate the need to notify Angular about
state changes in zoneless applications.

---

## 7. OnPush Change Detection

OnPush allows Angular to avoid refreshing component views that have
no relevant reason to be checked.

Instead of eagerly refreshing every reachable component during a broad
traversal, Angular can skip unchanged OnPush subtrees.

Consider the following application:

    AppComponent
    |
    |-- CustomerProfileComponent
    |
    |-- AnalyticsDashboardComponent
    |
    |-- ShoppingCartComponent

The customer adds a product to the shopping cart.

If the analytics dashboard and customer profile use OnPush, and neither
requires an update, Angular can avoid refreshing those views.

    CustomerProfileComponent     -> Skipped
    AnalyticsDashboardComponent  -> Skipped
    ShoppingCartComponent        -> Checked

This is a simplified illustration. The actual views checked depend on
the update notifications, component hierarchy and application configuration.

### When can an OnPush component be checked?

Common situations include:

1. The component receives a changed input through a template binding.
2. Angular handles an event in the component or its descendants.
3. A signal consumed by the component's template changes.
4. AsyncPipe receives a new value and marks the view for checking.
5. ChangeDetectorRef.markForCheck() is called.
6. ChangeDetectorRef.detectChanges() explicitly checks the view.

A newly created component also needs an initial rendering.

### Important clarification

OnPush does not mean:

- The component is rendered only once.
- The component cannot update automatically.
- The component only responds to inputs.
- Change Detection is disabled.

It means that Angular can avoid unnecessary view refreshes when no
relevant update is required.

---

## 8. Default / Eager vs OnPush

| Characteristic | Default / Eager | OnPush |
| --- | --- | --- |
| Checking behavior | Eager when reached by the traversal | Requires a relevant reason to refresh |
| Changed input references | Supported | Supported |
| Component template events | Supported | Supported |
| Signals | Supported | Supported |
| AsyncPipe | Supported | Supported |
| In-place input mutations | May become visible during a check | Do not independently trigger an input-based refresh |
| Unnecessary checks | Potentially more | Can be reduced |
| Explicit update notification | May be required in zoneless applications | Important for predictable updates |
| Default Angular version | Up to Angular 21 | Angular 22 onward |

Neither strategy is a substitute for good application architecture.

OnPush can reduce unnecessary work, but the actual performance benefit
depends on the application's component hierarchy and update patterns.

---

## 9. Reference equality and OnPush

One of the most important concepts when working with OnPush is
understanding JavaScript object references.

Consider a banking account:

```typescript
const account = {
  id: 'ACC-001',
  balance: 1500
};
```

The following operation modifies the existing object:

```typescript
account.balance = 1800;
```

The balance has changed, but the object itself is still the same object
in memory.

Now consider this operation:

```typescript
const updatedAccount = {
  ...account,
  balance: 1800
};
```

This creates a new object.

Although both objects represent the same bank account, they have
different references.

Angular can identify a new object reference passed through a component
input as a changed binding.

### Understanding the difference

    Mutation:

    account -----> Object A
                   balance: 1800

    The reference remains unchanged.


    Immutable update:

    account ----------> Object A
                        balance: 1500

    updatedAccount ---> Object B
                        balance: 1800

    The reference has changed.

### Why does this matter?

Suppose a parent component passes an account object to an OnPush child.

If the parent modifies the balance without replacing the object, Angular
does not see a new input reference.

The child may retain its previous displayed balance until another valid
reason causes its view to be checked.

If the parent replaces the account with a new object, Angular can
recognize the changed input and refresh the child.

Modern Angular uses Object.is when comparing input binding values.

Angular does not perform a recursive deep comparison of every property
inside an input object.

---

## 10. Mutable vs immutable updates

### Mutable update

The existing data structure is modified directly.

```typescript
account.balance = 1800;
```

Another common example is modifying an existing array:

```typescript
transactions.push(newTransaction);
```

Both operations preserve the original reference.

### Immutable update

A new data structure is created instead of modifying the existing one.

```typescript
account = {
  ...account,
  balance: 1800
};
```

For arrays:

```typescript
transactions = [
  ...transactions,
  newTransaction
];
```

These operations create new references.

### Real-world scenario: Healthcare

Suppose a hospital dashboard passes a patient record to multiple
components.

A nurse modifies the patient's appointment status.

If the application modifies the existing object directly, some OnPush
components may continue displaying outdated information.

Replacing the patient object with an updated version makes the change
easier to communicate through component inputs.

### Nested objects

The spread operator creates a shallow copy.

Consider a customer object containing an address.

```typescript
customer = {
  ...customer,
  address: {
    ...customer.address,
    city: 'London'
  }
};
```

Here, both the customer and the modified address receive new references.

It is not necessary to clone every object in the application.
Create new references along the parts of the data structure being
modified.

### Recommendation

Prefer immutable updates for state shared between components,
especially when that state is passed through OnPush inputs.

This does not mean mutation is forbidden everywhere.

Local mutation can be valid when Angular receives an appropriate
notification and the affected view is checked.

---

## 11. Events and OnPush

An OnPush component can update its own view when Angular handles an
event associated with that component.

Consider the following template:

```html
<p>Selected products: {{ quantity }}</p>

<button (click)="increaseQuantity()">
  Add product
</button>
```

The component contains a regular numeric property.

```typescript
quantity = 0;

increaseQuantity(): void {
  this.quantity += 1;
}
```

Although quantity is not a signal, the interface can still update.

Angular handles the click through its template event binding and
recognizes that the relevant view needs to be checked.

An event inside an OnPush subtree can also cause relevant ancestor
views to be checked.

### Common misconception

OnPush does not require every property to be represented by a signal
or observable.

Regular properties can work correctly when their changes happen in a
context that appropriately notifies Angular.

---

## 12. Zone.js

Zone.js has traditionally helped Angular determine when asynchronous
activity occurs in an application.

It integrates with various browser APIs, including timers, promises
and browser events.

Consider the following operation:

```typescript
setTimeout(() => {
  this.status = 'Completed';
}, 1000);
```

In a traditional Zone.js-based Angular application, completion of the
timer can lead Angular to schedule change detection.

However, Zone.js does not understand the business meaning of the
operation.

It does not know:

- Whether a bank account balance changed.
- Whether a patient record was updated.
- Whether a component needs to display new information.
- Whether the completed task affected the UI at all.

It observes asynchronous activity rather than understanding
individual application state changes.

### Potential cost

Suppose an analytics application performs frequent background tasks.

Some of these tasks might not modify any displayed data.

Zone.js-based scheduling can still lead to change detection work
that provides little or no visual benefit.

### Important distinction

Zone.js does not perform Angular's change detection itself.

It helps Angular determine when synchronization may be necessary.

The Angular framework performs the actual view checking and DOM
updates.

---

## 13. Zoneless Change Detection

Zoneless Change Detection allows Angular to manage UI synchronization
without relying on Zone.js for scheduling.

Instead of treating general asynchronous activity as a reason to
check application state, Angular can receive more specific update
notifications through its own APIs.

Examples include:

- Updating a signal consumed by a template.
- Calling ChangeDetectorRef.markForCheck().
- Updating a component input through ComponentRef.setInput().
- Handling an Angular template or host event.
- Receiving an asynchronous value through AsyncPipe.

### Version support

| Angular version | Zoneless behavior |
| --- | --- |
| Angular 18-19 | Experimental support |
| Angular 20 | Available as an opt-in; stable from 20.2 |
| Angular 21 onward | Enabled by default unless overridden |

### Real-world scenario: Cybersecurity platform

Imagine a security dashboard receiving frequent background messages.

Some messages contain diagnostic information that does not affect
the interface.

Other messages contain critical security alerts that must immediately
be displayed.

With zoneless change detection, the application can update the
reactive state whenever a relevant alert arrives.

Angular can then schedule the necessary view synchronization.

Unrelated asynchronous activity does not automatically require the
same amount of change detection work.

### Example: An ordinary property

```typescript
setTimeout(() => {
  this.status = 'Completed';
}, 1000);
```

In a zoneless application, this assignment alone does not provide
Angular with a specific update notification.

The interface may remain outdated until another notification
causes the view to be checked.

### Example: A signal

```typescript
readonly status = signal('Pending');

setTimeout(() => {
  this.status.set('Completed');
}, 1000);
```

When the status signal is consumed by the template, updating its
value tells Angular that the corresponding view needs synchronization.

### Advantages

- More predictable update notifications.
- Reduced reliance on patched browser APIs.
- Potentially fewer unnecessary change detection cycles.
- Improved compatibility with modern browser features.

Zoneless does not remove Change Detection.

It changes how Angular determines when synchronization is needed.

---

## 14. Signals and Change Detection

A signal is a reactive container that holds a value and can notify
its consumers when that value changes.

Consider a logistics application:

```typescript
readonly shipmentStatus = signal('In transit');
```

The template reads the signal:

```html
<p>{{ shipmentStatus() }}</p>
```

When the shipment is delivered:

```typescript
this.shipmentStatus.set('Delivered');
```

Angular knows that a template consumes this signal.

When the signal changes, Angular can mark the associated view as
requiring an update and schedule synchronization.

### Regular property vs signal

| Regular property | Signal |
| --- | --- |
| Stores a value | Stores a reactive value |
| Assignment does not independently notify Angular | Value changes can notify Angular |
| Read using property access | Read by calling the signal |
| Works with template events and explicit notifications | Integrates with Angular's reactive tracking |

### Signals and objects

Signals do not automatically detect every internal object mutation.

Consider a signal containing an account object.

```typescript
readonly account = signal({
  balance: 1500
});
```

The following operation modifies the internal object directly:

```typescript
this.account().balance = 1800;
```

This does not notify signal consumers that a new value has been set.

A better approach is:

```typescript
this.account.update(currentAccount => ({
  ...currentAccount,
  balance: 1800
}));
```

The new object reference allows Angular's signal system to recognize
the update.

By default, signals use referential equality through Object.is.

### Important clarification

Signals and OnPush are complementary concepts.

- Signals help communicate reactive state changes.
- OnPush helps Angular avoid unnecessary component view refreshes.

Signals do not replace the component change detection strategy.

---

## 15. AsyncPipe and Change Detection

Angular applications frequently receive data asynchronously through
observables and promises.

AsyncPipe provides a convenient way to consume asynchronous values
directly in a template.

```html
<p>{{ paymentStatus$ | async }}</p>
```

When a new value is emitted, AsyncPipe marks the view so that Angular
can refresh the displayed information.

It also manages the observable subscription for the template and
unsubscribes when the component is destroyed.

### Real-world scenario: Payment processing

A payment can transition through several states:

    Pending
       |
       v
    Processing
       |
       v
    Approved

When an observable emits a new payment status, AsyncPipe helps
ensure that the relevant view is marked for checking.

This works with OnPush components and zoneless applications.

AsyncPipe is particularly useful when the template needs to consume
an existing observable or promise without manually implementing the
subscription and update notification.

---

## 16. ChangeDetectorRef

ChangeDetectorRef is an Angular API that gives developers explicit
control over certain aspects of change detection for a view.

It can be obtained through dependency injection.

```typescript
private readonly cdr = inject(ChangeDetectorRef);
```

The four main methods are:

| Method | Purpose |
| --- | --- |
| markForCheck() | Requests that the view be considered for a future check |
| detectChanges() | Performs an immediate local change detection check |
| detach() | Excludes the view from ordinary change detection traversal |
| reattach() | Includes the detached view in normal traversal again |

These methods solve different problems.

---

## 17. markForCheck()

markForCheck() tells Angular that a view needs to be checked.

It is useful when an OnPush component changes state through a
mechanism that does not otherwise notify Angular.

### Real-world scenario: External identity verification SDK

A digital banking platform integrates a third-party identity
verification service.

The external library invokes a callback when verification completes.

```typescript
onVerificationCompleted(): void {
  this.status = 'Verified';

  this.cdr.markForCheck();
}
```

The assignment updates the component's state.

The call to markForCheck() informs Angular that the view needs
synchronization.

Angular can then refresh it during the scheduled update.

### What markForCheck() does not do

It does not synchronously update the DOM at the exact line where
the method is called.

It marks the view and relevant ancestors for checking and notifies
Angular that synchronization is required.

### Mental model

    State updated
         |
         v
    markForCheck()
         |
         v
    Angular schedules synchronization
         |
         v
    Relevant view is checked

---

## 18. detectChanges()

detectChanges() explicitly initiates a local change detection
check for the current view and its eligible descendants.

```typescript
refreshView(): void {
  this.cdr.detectChanges();
}
```

Unlike markForCheck(), this method performs its check synchronously.

It is particularly useful when implementing manual refresh behavior
for a detached view.

### Key difference

| markForCheck() | detectChanges() |
| --- | --- |
| Requests a scheduled check | Performs a local check immediately |
| Does not synchronously update bindings | Evaluates and updates relevant bindings during the call |
| Usually preferred for ordinary notifications | Useful when explicit local control is required |
| Integrates with normal scheduling | Can check a detached view explicitly |

An immediate DOM update does not necessarily mean the browser has
already painted the result on the screen.

Browser painting is a separate operation.

Do not use detectChanges() as the automatic solution to every
UI update problem.

---

## 19. detach()

detach() removes a view from ordinary change detection traversal.

```typescript
this.cdr.detach();
```

The component still exists.

Its DOM elements remain present, its methods can still execute,
and its internal data can continue changing.

However, Angular skips the detached view during normal traversal.

Even if the detached view is marked for checking, that alone does
not restore normal updates.

### Real-world scenario: High-frequency monitoring dashboard

Suppose an infrastructure monitoring system receives thousands of
metrics per minute.

Displaying every individual update might be unnecessary and expensive.

A developer could detach a particular monitoring view, accumulate
the incoming values, and explicitly refresh the view at a controlled
interval.

The conceptual flow is:

    Incoming metrics
          |
          v
    Update internal data
          |
          v
    Buffer or aggregate updates
          |
          v
    detectChanges()
          |
          v
    Refresh the displayed snapshot

This approach provides control over the refresh frequency.

However, it introduces the responsibility of managing synchronization
manually.

For most applications, batching incoming data and using reactive
state with normal Angular scheduling is simpler.

Detach should be reserved for situations where profiling demonstrates
a need for more specialized control.

---

## 20. reattach()

reattach() restores a previously detached view to normal change
detection traversal.

```typescript
this.cdr.reattach();
```

If the view contains pending state changes, it may also need to be
marked for checking.

```typescript
this.cdr.reattach();
this.cdr.markForCheck();
```

### Real-world scenario: Financial analytics

A user pauses a live transaction monitor to inspect its current
information.

The application detaches the monitoring view while continuing to
receive data.

When the user resumes live monitoring, the application reattaches
the view and requests synchronization.

### Important clarification

Detaching a view does not stop:

- Network requests.
- Observable emissions.
- Timers.
- Data collection.
- Component methods.

It only changes how Angular checks that view.

Those other resources require their own management.

---

## 21. Common Change Detection problems

### Problem 1: An input object is mutated directly

A parent modifies an object but passes the same reference to an
OnPush child.

The child may not refresh because the input reference did not change.

Solution:

Create a new object reference when updating shared state.

### Problem 2: A regular property changes asynchronously

An external callback modifies a component property without notifying
Angular.

This can leave a zoneless or OnPush view displaying stale data.

Solution:

Use a signal, AsyncPipe, or markForCheck(), depending on the situation.

### Problem 3: Mutating the contents of a signal directly

The application modifies an object stored inside a signal without
calling set() or update() with a changed value.

Solution:

Use the signal's update API and return a new object when appropriate.

### Problem 4: A detached component does not refresh

The developer calls markForCheck() on a detached view.

The view remains excluded from normal change detection traversal.

Solution:

Use detectChanges() for an explicit local refresh, or reattach()
to restore normal traversal.

### Problem 5: Expensive template calculations

A template calls a computationally expensive method.

```html
<p>{{ calculateTotalRevenue() }}</p>
```

Whenever Angular evaluates this binding, the method may execute again.

For a large dataset, repeated calculations can make the interface
less responsive.

Solution:

Use an appropriate cached or derived value, such as a computed
signal or a pure pipe, when the calculation is expensive.

Not every method call in a template is a performance problem.
The cost and frequency of execution determine whether optimization
is necessary.

---

## 22. ExpressionChangedAfterItHasBeenCheckedError

Angular can report this error in development mode when a binding
changes after Angular has already checked it and expects the
rendered state to be stable.

A simplified scenario:

1. Angular checks a component and evaluates a binding.
2. Another operation changes that binding during the same
   rendering process.
3. A development-mode verification detects the inconsistent value.
4. Angular reports NG0100.

Possible causes include:

- Updating state too late in a lifecycle hook.
- A child modifying the parent's already-checked state.
- A template getter returning inconsistent values.

The correct solution is to identify the unexpected state change
and determine when that state should be initialized or updated.

Adding setTimeout() or detectChanges() merely to suppress the error
can hide the underlying design problem.

The lifecycle-related details are covered more thoroughly when
studying Angular component lifecycle hooks.

---

## 23. Optimizing Change Detection

### 1. Prefer OnPush for predictable component updates

Use components that communicate state changes through clear and
supported notification mechanisms.

### 2. Prefer immutable updates for shared inputs

Replace changed objects and arrays rather than depending on
undetected internal mutations.

### 3. Use signals for reactive local state

Signals help Angular identify views consuming changed state.

### 4. Use AsyncPipe for asynchronous template values

Avoid unnecessary manual subscription and change detection logic
when AsyncPipe already solves the problem.

### 5. Avoid unnecessarily expensive template expressions

For expensive derived values, consider computed signals, pure pipes,
or another appropriate caching mechanism.

### 6. Track collection items using stable identifiers

When Angular renders a collection, tracking each item by its stable
identifier can reduce unnecessary DOM recreation.

```html
@for (transaction of transactions(); track transaction.id) {
  <p>{{ transaction.amount }}</p>
}
```

Tracking improves collection rendering efficiency.

It does not prevent the containing component from being checked.

### 7. Batch high-frequency updates when appropriate

Analytics, cybersecurity and financial monitoring applications may
receive more updates than users can meaningfully observe.

Rather than refreshing the interface for every incoming message,
the application can aggregate or sample updates where business
requirements allow.

### 8. Profile before introducing manual optimizations

Angular DevTools provides a profiler that helps identify:

- Expensive change detection cycles.
- Components consuming excessive processing time.
- Frequently checked components.
- Expensive template and lifecycle execution.

Use measurements rather than assumptions to identify performance
bottlenecks.

### 9. Avoid unnecessary manual change detection

Do not introduce detectChanges(), detach(), or reattach() throughout
the application without a specific requirement.

Manual control increases complexity and can introduce synchronization
problems.

---

## 24. Frequently misunderstood concepts

| Misconception | Correct understanding |
| --- | --- |
| Change Detection recreates the entire DOM | Angular updates the DOM bindings that require changes |
| OnPush renders a component only once | OnPush permits subsequent updates and can skip unnecessary refreshes |
| OnPush only responds to input changes | Events, signals and explicit notifications can also refresh the view |
| Eager always checks every component | Skipped subtrees and targeted traversal can limit checking |
| Zone.js performs Change Detection | Zone.js assists with scheduling in zone-based applications |
| Zoneless disables Change Detection | Zoneless changes the scheduling mechanism |
| Signals replace OnPush | Signals and OnPush work together |
| Signals detect all object mutations | In-place mutations are not automatically tracked by signals |
| markForCheck() immediately updates the DOM | It requests a scheduled check |
| detach() destroys the component | It only excludes the view from normal change detection |
| OnPush always makes an application faster | The benefit depends on the application's actual behavior |

---

## 25. Summary

Change Detection keeps Angular's rendered views synchronized with
application state.

Understanding it requires distinguishing three operations:

- Scheduling a change detection update.
- Determining which views should be checked.
- Applying necessary DOM changes.

Eager performs checks when the relevant traversal reaches a component.

OnPush allows Angular to skip views that do not require refreshing
and is the default strategy from Angular 22 onward.

Zoneless Change Detection is the default from Angular 21 onward
and relies on Angular's own update notifications instead of Zone.js
for scheduling.

Immutable updates, signals, AsyncPipe and well-designed component
boundaries help make UI synchronization predictable.

ChangeDetectorRef provides additional control when normal reactive
mechanisms are not sufficient.

The objective is not to eliminate Change Detection.

The objective is to keep the interface accurate while avoiding
unnecessary computational work.
