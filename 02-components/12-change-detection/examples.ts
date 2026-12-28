
// ======================================================
// 02.12. Change Detection
// ======================================================
//
// These examples target Angular 22+.
//
// Each component demonstrates a specific change detection
// concept. The components are independent unless explicitly
// composed together.
//
// They are educational examples intended to be used inside
// an Angular application, not standalone Node.js scripts.
//
// ======================================================

import {
    Component,
    Input,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    OnDestroy,
    inject,
    signal,
    computed,
  } from '@angular/core';
  
  import { AsyncPipe } from '@angular/common';
  import { BehaviorSubject } from 'rxjs';
  
  // ======================================================
  // 1. Basic Change Detection
  // Domain: E-commerce
  // ======================================================
  
  @Component({
    selector: 'app-shopping-cart',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Shopping cart</h2>
  
      <p>Selected products: {{ quantity }}</p>
  
      <button (click)="addProduct()">
        Add product
      </button>
    `,
  })
  export class ShoppingCartComponent {
    quantity = 0;
  
    addProduct(): void {
      this.quantity += 1;
    }
  }
  
  // Explanation:
  //
  // Initial state:
  // quantity = 0
  //
  // When the user clicks the button:
  //
  // 1. Angular handles the template event.
  // 2. addProduct() modifies the quantity.
  // 3. Angular checks the relevant view.
  // 4. The displayed quantity changes.
  //
  // A regular property works here because Angular handles
  // the click event.
  //
  // Expected result:
  //
  // Selected products: 0
  // Selected products: 1
  // Selected products: 2
  //
  // OnPush does not prevent ordinary component event updates.
  
  
  // ======================================================
  // 2. Explicit Change Detection Strategies
  // Domain: Digital banking
  // ======================================================
  
  interface BankAccount {
    id: string;
    balance: number;
    currency: string;
  }
  
  // ------------------------------------------------------
  // Eager component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-eager-balance',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
      <h3>Eager component</h3>
      <p>{{ account.balance }} {{ account.currency }}</p>
    `,
  })
  export class EagerBalanceComponent {
    @Input({ required: true })
    account!: BankAccount;
  }
  
  // Eager is the modern name for the traditional Default
  // strategy.
  //
  // The component is checked eagerly when the relevant
  // change detection traversal reaches its view.
  //
  // Before Angular 22, the equivalent configuration was:
  //
  // changeDetection: ChangeDetectionStrategy.Default
  //
  // Default is now deprecated in favor of Eager.
  
  
  // ------------------------------------------------------
  // OnPush component
  // ------------------------------------------------------
  
  @Component({
    selector: 'app-on-push-balance',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h3>OnPush component</h3>
      <p>{{ account.balance }} {{ account.currency }}</p>
    `,
  })
  export class OnPushBalanceComponent {
    @Input({ required: true })
    account!: BankAccount;
  }
  
  // Angular can skip this component's view when the input
  // reference remains unchanged and no other relevant
  // update notification is received.
  
  
  // ======================================================
  // 3. Mutable vs Immutable Input Updates
  // Domain: Digital banking
  // ======================================================
  
  @Component({
    selector: 'app-banking-dashboard',
    standalone: true,
    imports: [
      EagerBalanceComponent,
      OnPushBalanceComponent,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Banking dashboard</h2>
  
      <p>Parent balance: {{ account.balance }}</p>
  
      <app-eager-balance [account]="account" />
  
      <app-on-push-balance [account]="account" />
  
      <button (click)="depositMutable()">
        Mutable deposit
      </button>
  
      <button (click)="depositImmutable()">
        Immutable deposit
      </button>
    `,
  })
  export class BankingDashboardComponent {
    account: BankAccount = {
      id: 'ACC-001',
      balance: 1500,
      currency: 'USD',
    };
  
    // Deliberately demonstrates direct mutation.
    //
    // The existing object is modified, but its reference
    // remains unchanged.
  
    depositMutable(): void {
      this.account.balance += 300;
    }
  
    // Recommended for shared component input state.
    //
    // A new object is created and assigned to the account
    // property.
  
    depositImmutable(): void {
      this.account = {
        ...this.account,
        balance: this.account.balance + 300,
      };
    }
  }
  
  // Expected behavior:
  //
  // Initial rendering:
  //
  // Parent balance: $1,500
  // Eager balance:  $1,500
  // OnPush balance: $1,500
  //
  // After clicking "Mutable deposit":
  //
  // Parent balance: $1,800
  // Eager balance:  $1,800
  // OnPush balance: $1,500
  //
  // Why?
  //
  // The click occurs in the parent component.
  // Angular checks the parent and reaches the Eager child.
  //
  // The OnPush child still receives the same account
  // reference and can be skipped.
  //
  // After clicking "Immutable deposit":
  //
  // Parent balance: $2,100
  // Eager balance:  $2,100
  // OnPush balance: $2,100
  //
  // The new account reference is recognized as a changed
  // input, allowing the OnPush child to refresh.
  //
  // These results assume that no other event or notification
  // independently causes the OnPush child to be checked.
  
  
  // ======================================================
  // 4. Understanding JavaScript References
  // Domain: Healthcare
  // ======================================================
  
  interface PatientAddress {
    city: string;
    country: string;
  }
  
  interface Patient {
    id: string;
    name: string;
    status: 'scheduled' | 'confirmed' | 'cancelled';
    address: PatientAddress;
  }
  
  export function demonstratePatientReferences(): void {
    const patient: Patient = {
      id: 'PAT-001',
      name: 'James Wilson',
      status: 'scheduled',
      address: {
        city: 'Manchester',
        country: 'United Kingdom',
      },
    };
  
    // Both variables refer to the same object.
  
    const samePatient = patient;
  
    samePatient.status = 'confirmed';
  
    console.log(patient.status);
    // confirmed
  
    console.log(Object.is(patient, samePatient));
    // true
  
    // Create a new patient object.
  
    const updatedPatient: Patient = {
      ...patient,
      status: 'cancelled',
    };
  
    console.log(Object.is(patient, updatedPatient));
    // false
  
    console.log(patient.status);
    // confirmed
  
    console.log(updatedPatient.status);
    // cancelled
  
    // The spread operator creates a shallow copy.
    // Both patient objects still share the same address.
  
    console.log(
      Object.is(patient.address, updatedPatient.address)
    );
    // true
  
    // Updating a nested object immutably requires creating
    // a new reference for the modified nested object.
  
    const relocatedPatient: Patient = {
      ...updatedPatient,
      address: {
        ...updatedPatient.address,
        city: 'London',
      },
    };
  
    console.log(
      Object.is(
        updatedPatient.address,
        relocatedPatient.address
      )
    );
    // false
  
    console.log(updatedPatient.address.city);
    // Manchester
  
    console.log(relocatedPatient.address.city);
    // London
  }
  
  // This is a pure TypeScript example.
  //
  // It explains why an immutable update can produce a
  // changed Angular input while an in-place mutation
  // preserves the original reference.
  
  
  // ======================================================
  // 5. Immutable Array Updates
  // Domain: Financial transactions
  // ======================================================
  
  interface Transaction {
    id: string;
    amount: number;
    description: string;
  }
  
  export function demonstrateTransactionUpdates(): void {
    let transactions: Transaction[] = [
      {
        id: 'TX-001',
        amount: 120,
        description: 'Software subscription',
      },
    ];
  
    const originalReference = transactions;
  
    // Mutable operation:
    // push modifies the existing array.
  
    transactions.push({
      id: 'TX-002',
      amount: 250,
      description: 'Cloud infrastructure',
    });
  
    console.log(
      Object.is(originalReference, transactions)
    );
    // true
  
    const previousReference = transactions;
  
    // Immutable operation:
    // a new array is created.
  
    transactions = [
      ...transactions,
      {
        id: 'TX-003',
        amount: 75,
        description: 'Analytics service',
      },
    ];
  
    console.log(
      Object.is(previousReference, transactions)
    );
    // false
  
    // Immutable update of an individual item.
  
    transactions = transactions.map(transaction =>
      transaction.id === 'TX-001'
        ? {
            ...transaction,
            amount: 150,
          }
        : transaction
    );
  
    // Immutable removal.
  
    transactions = transactions.filter(
      transaction => transaction.id !== 'TX-002'
    );
  
    console.log(transactions);
  }
  
  // A new array reference can be recognized as a changed
  // input when passed to an OnPush child component.
  //
  // map() also allows an updated item to receive a new
  // object reference while preserving unchanged items.
  
  
  // ======================================================
  // 6. Signals and OnPush
  // Domain: Logistics
  // ======================================================
  
  type ShipmentStatus =
    | 'Pending'
    | 'In transit'
    | 'Delivered';
  
  @Component({
    selector: 'app-shipment-tracking',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Shipment tracking</h2>
  
      <p>Status: {{ status() }}</p>
  
      <button (click)="dispatch()">
        Dispatch shipment
      </button>
  
      <button (click)="deliver()">
        Confirm delivery
      </button>
    `,
  })
  export class ShipmentTrackingComponent {
    readonly status = signal<ShipmentStatus>('Pending');
  
    dispatch(): void {
      this.status.set('In transit');
    }
  
    deliver(): void {
      this.status.set('Delivered');
    }
  }
  
  // Explanation:
  //
  // The template reads the status signal.
  //
  // Angular tracks the signal as a dependency of the view.
  //
  // When the signal changes, Angular can mark the consuming
  // view for synchronization.
  //
  // Expected result:
  //
  // Pending -> In transit -> Delivered
  //
  // Both the template events and changed signal values
  // provide Angular with relevant update notifications.
  
  
  // ======================================================
  // 7. Signals and Object Mutations
  // Domain: Cybersecurity
  // ======================================================
  
  interface SecurityMetrics {
    activeThreats: number;
    resolvedThreats: number;
  }
  
  @Component({
    selector: 'app-security-metrics',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Security metrics</h2>
  
      <p>Active threats: {{ metrics().activeThreats }}</p>
  
      <p>Resolved threats: {{ metrics().resolvedThreats }}</p>
  
      <button (click)="registerThreat()">
        Register threat
      </button>
  
      <button (click)="resolveThreat()">
        Resolve threat
      </button>
    `,
  })
  export class SecurityMetricsComponent {
    readonly metrics = signal<SecurityMetrics>({
      activeThreats: 3,
      resolvedThreats: 10,
    });
  
    registerThreat(): void {
      this.metrics.update(currentMetrics => ({
        ...currentMetrics,
        activeThreats: currentMetrics.activeThreats + 1,
      }));
    }
  
    resolveThreat(): void {
      this.metrics.update(currentMetrics => {
        if (currentMetrics.activeThreats === 0) {
          // Nothing changed, so preserve the reference.
          return currentMetrics;
        }
  
        return {
          activeThreats: currentMetrics.activeThreats - 1,
          resolvedThreats: currentMetrics.resolvedThreats + 1,
        };
      });
    }
  
    // Incorrect as a signal notification mechanism:
    //
    // registerThreatIncorrectly(): void {
    //   this.metrics().activeThreats += 1;
    // }
    //
    // This modifies the internal object without notifying
    // the signal system.
    //
    // Another notification, such as a template click, might
    // still refresh the view and hide the problem.
    //
    // Do not rely on that behavior.
  }
  
  // The correct approach returns a new object.
  //
  // The signal recognizes the changed value through its
  // default equality comparison.
  
  
  // ======================================================
  // 8. Zoneless Asynchronous Updates
  // Domain: Artificial intelligence
  // ======================================================
  
  type ModelProcessingStatus =
    | 'Idle'
    | 'Processing'
    | 'Completed';
  
  @Component({
    selector: 'app-ai-processing',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>AI document processing</h2>
  
      <p>Status: {{ status() }}</p>
  
      <button (click)="processDocument()">
        Process document
      </button>
    `,
  })
  export class AiProcessingComponent implements OnDestroy {
    readonly status =
      signal<ModelProcessingStatus>('Idle');
  
    private timer?: ReturnType<typeof setTimeout>;
  
    processDocument(): void {
      clearTimeout(this.timer);
  
      this.status.set('Processing');
  
      // Simulate an asynchronous external processing task.
      // No real AI request is performed.
  
      this.timer = setTimeout(() => {
        this.status.set('Completed');
      }, 1000);
    }
  
    ngOnDestroy(): void {
      clearTimeout(this.timer);
    }
  }
  
  // Expected behavior:
  //
  // Immediately after clicking:
  //
  // Status: Processing
  //
  // Approximately one second later:
  //
  // Status: Completed
  //
  // This works with zoneless change detection.
  //
  // The timer callback updates a signal consumed by the
  // template, which provides Angular with an update
  // notification.
  //
  // The timer itself does not need to be tracked by Zone.js.
  //
  // ngOnDestroy cleans up pending work when the component
  // is removed.
  
  
  // ======================================================
  // 9. markForCheck() with an External Callback
  // Domain: Identity verification
  // ======================================================
  
  type VerificationStatus =
    | 'Not verified'
    | 'Verifying'
    | 'Verified';
  
  @Component({
    selector: 'app-identity-verification',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Identity verification</h2>
  
      <p>Status: {{ status }}</p>
  
      <button (click)="startVerification()">
        Start verification
      </button>
    `,
  })
  export class IdentityVerificationComponent
    implements OnDestroy {
  
    private readonly cdr = inject(ChangeDetectorRef);
  
    private timer?: ReturnType<typeof setTimeout>;
  
    status: VerificationStatus = 'Not verified';
  
    startVerification(): void {
      clearTimeout(this.timer);
  
      // This update happens inside an Angular template
      // event and receives an appropriate notification.
  
      this.status = 'Verifying';
  
      // Simulate an external verification SDK callback.
  
      this.timer = setTimeout(() => {
        this.status = 'Verified';
  
        // The regular property assignment alone does not
        // notify Angular in a zoneless application.
        //
        // Explicitly request synchronization.
  
        this.cdr.markForCheck();
      }, 1000);
    }
  
    ngOnDestroy(): void {
      clearTimeout(this.timer);
    }
  }
  
  // Expected result:
  //
  // Not verified -> Verifying -> Verified
  //
  // Without markForCheck(), the final status could remain
  // outdated until another relevant check occurs.
  //
  // markForCheck() requests a scheduled update rather than
  // synchronously refreshing the component.
  //
  // This example demonstrates situations where the
  // component must integrate with non-reactive code.
  //
  // For new local reactive state, a signal would often be
  // the simpler alternative.
  
  
  // ======================================================
  // 10. AsyncPipe and OnPush
  // Domain: Payment processing
  // ======================================================
  
  type PaymentStatus =
    | 'Pending'
    | 'Processing'
    | 'Approved';
  
  @Component({
    selector: 'app-payment-status',
    standalone: true,
    imports: [AsyncPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Payment status</h2>
  
      <p>Status: {{ status$ | async }}</p>
  
      <button (click)="processPayment()">
        Process payment
      </button>
    `,
  })
  export class PaymentStatusComponent implements OnDestroy {
    private readonly statusSubject =
      new BehaviorSubject<PaymentStatus>('Pending');
  
    readonly status$ = this.statusSubject.asObservable();
  
    private timer?: ReturnType<typeof setTimeout>;
  
    processPayment(): void {
      clearTimeout(this.timer);
  
      this.statusSubject.next('Processing');
  
      // Simulate the asynchronous response from a
      // payment processing service.
  
      this.timer = setTimeout(() => {
        this.statusSubject.next('Approved');
      }, 1000);
    }
  
    ngOnDestroy(): void {
      clearTimeout(this.timer);
      this.statusSubject.complete();
    }
  }
  
  // Explanation:
  //
  // BehaviorSubject stores the current payment status
  // and emits subsequent values.
  //
  // AsyncPipe subscribes to the observable and displays
  // the latest emitted value.
  //
  // When a new value arrives, AsyncPipe marks the view
  // for checking.
  //
  // Expected result:
  //
  // Pending -> Processing -> Approved
  //
  // No manual markForCheck() call is necessary.
  //
  // AsyncPipe also handles the template subscription
  // cleanup when the component is destroyed.
  
  
  // ======================================================
  // 11. detach(), detectChanges() and reattach()
  // Domain: Infrastructure monitoring
  // ======================================================
  
  @Component({
    selector: 'app-system-monitor',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Infrastructure monitor</h2>
  
      <p>Processed requests: {{ processedRequests }}</p>
  
      <p>Automatic refresh: {{ paused ? 'Off' : 'On' }}</p>
  
      <button (click)="recordRequests()">
        Record 100 requests
      </button>
  
      <button (click)="pauseRefresh()">
        Pause automatic refresh
      </button>
  
      <button (click)="refreshManually()">
        Refresh manually
      </button>
  
      <button (click)="resumeRefresh()">
        Resume automatic refresh
      </button>
    `,
  })
  export class SystemMonitorComponent {
    private readonly cdr = inject(ChangeDetectorRef);
  
    processedRequests = 0;
    paused = false;
  
    recordRequests(): void {
      // Simulate a new batch of monitoring data.
      //
      // This method can execute even when the view
      // is detached.
  
      this.processedRequests += 100;
    }
  
    pauseRefresh(): void {
      this.paused = true;
  
      // Exclude this view from normal change detection.
  
      this.cdr.detach();
  
      // Perform one final local refresh so the interface
      // displays "Automatic refresh: Off".
  
      this.cdr.detectChanges();
    }
  
    refreshManually(): void {
      // Explicitly refresh the current view, even when
      // it is detached from ordinary traversal.
  
      this.cdr.detectChanges();
    }
  
    resumeRefresh(): void {
      this.paused = false;
  
      // Restore participation in normal change detection.
  
      this.cdr.reattach();
  
      // Request synchronization of any pending changes.
  
      this.cdr.markForCheck();
    }
  }
  
  // Demonstration:
  //
  // Step 1:
  // Click "Record 100 requests".
  //
  // Displayed requests: 100
  //
  // Step 2:
  // Click "Pause automatic refresh".
  //
  // Automatic refresh: Off
  //
  // Step 3:
  // Click "Record 100 requests" twice.
  //
  // Internal processedRequests: 300
  // Displayed requests: 100
  //
  // The view is detached, but its internal data
  // continues changing.
  //
  // Step 4:
  // Click "Refresh manually".
  //
  // Displayed requests: 300
  //
  // detectChanges() explicitly checks the detached view.
  //
  // Step 5:
  // Click "Resume automatic refresh".
  //
  // Automatic refresh: On
  //
  // Step 6:
  // Click "Record 100 requests".
  //
  // Displayed requests: 400
  //
  // Normal component updates are restored.
  //
  // This is a controlled educational scenario.
  // A real high-frequency monitoring application might
  // receive data from an external service and refresh
  // a snapshot at a controlled interval.
  
  
  // ======================================================
  // 12. Expensive Template Calculations
  // Domain: Financial analytics
  // ======================================================
  
  interface RevenueRecord {
    id: string;
    amount: number;
  }
  
  @Component({
    selector: 'app-revenue-dashboard',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Revenue dashboard</h2>
  
      <p>Total revenue: {{ totalRevenue() }} USD</p>
  
      <button (click)="addRevenue()">
        Register revenue
      </button>
  
      <button (click)="toggleDetails()">
        Toggle details
      </button>
  
      @if (showDetails()) {
        <p>Registered records: {{ revenues().length }}</p>
      }
    `,
  })
  export class RevenueDashboardComponent {
    readonly revenues = signal<RevenueRecord[]>([
      {
        id: 'REV-001',
        amount: 1500,
      },
      {
        id: 'REV-002',
        amount: 2500,
      },
      {
        id: 'REV-003',
        amount: 3000,
      },
    ]);
  
    readonly showDetails = signal(false);
  
    // A computed signal holds a derived value.
    //
    // Angular caches its result and invalidates it
    // when a tracked dependency changes.
  
    readonly totalRevenue = computed(() =>
      this.revenues().reduce(
        (total, revenue) => total + revenue.amount,
        0
      )
    );
  
    addRevenue(): void {
      this.revenues.update(currentRevenues => [
        ...currentRevenues,
        {
          id: `REV-${currentRevenues.length + 1}`,
          amount: 500,
        },
      ]);
    }
  
    toggleDetails(): void {
      this.showDetails.update(currentValue => !currentValue);
    }
  
    // Potentially inefficient alternative for expensive
    // calculations:
    //
    // calculateTotalRevenue(): number {
    //   return this.revenues().reduce(
    //     (total, revenue) => total + revenue.amount,
    //     0
    //   );
    // }
    //
    // Template:
    //
    // {{ calculateTotalRevenue() }}
    //
    // The method can execute every time Angular evaluates
    // the corresponding template expression.
  }
  
  // Expected behavior:
  //
  // Initial total revenue: 7000 USD
  //
  // Clicking "Toggle details":
  //
  // The revenues signal has not changed.
  // The computed revenue value remains cached.
  //
  // Clicking "Register revenue":
  //
  // revenues receives a new array.
  // totalRevenue is invalidated and recalculated when read.
  //
  // New total revenue: 7500 USD
  //
  // The small dataset is used for clarity. The performance
  // benefit becomes more relevant for expensive calculations
  // involving larger datasets.
  
  
  // ======================================================
  // 13. Stable Collection Tracking
  // Domain: SaaS subscription management
  // ======================================================
  
  interface Subscription {
    id: string;
    customer: string;
    status: 'active' | 'cancelled';
  }
  
  @Component({
    selector: 'app-subscription-list',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <h2>Subscriptions</h2>
  
      @for (
        subscription of subscriptions();
        track subscription.id
      ) {
        <div>
          <span>{{ subscription.customer }}</span>
  
          <span>{{ subscription.status }}</span>
  
          <button
            (click)="cancelSubscription(subscription.id)"
          >
            Cancel
          </button>
        </div>
      }
    `,
  })
  export class SubscriptionListComponent {
    readonly subscriptions = signal<Subscription[]>([
      {
        id: 'SUB-001',
        customer: 'Cloud Solutions Ltd',
        status: 'active',
      },
      {
        id: 'SUB-002',
        customer: 'Digital Health Services',
        status: 'active',
      },
      {
        id: 'SUB-003',
        customer: 'Finance Analytics Group',
        status: 'active',
      },
    ]);
  
    cancelSubscription(id: string): void {
      this.subscriptions.update(currentSubscriptions =>
        currentSubscriptions.map(subscription =>
          subscription.id === id
            ? {
                ...subscription,
                status: 'cancelled' as const,
              }
            : subscription
        )
      );
    }
  }
  
  // Two complementary mechanisms are involved:
  //
  // 1. The signal update notifies Angular that the
  //    consuming view needs synchronization.
  //
  // 2. The stable subscription ID helps Angular associate
  //    each collection item with its existing DOM elements.
  //
  // Cancelling one subscription does not require rebuilding
  // the entire list.
  //
  // Angular can preserve existing elements and update the
  // bindings that changed.
  
  
  // ======================================================
  // Final observations
  // ======================================================
  //
  // 1. Change Detection keeps the interface synchronized
  //    with application state.
  //
  // 2. Eager checks a view when the relevant traversal
  //    reaches it.
  //
  // 3. OnPush can skip views that do not require a refresh.
  //
  // 4. Immutable updates make shared input changes
  //    easier to detect.
  //
  // 5. Signals provide reactive update notifications.
  //
  // 6. AsyncPipe integrates asynchronous values with
  //    Angular's change detection mechanisms.
  //
  // 7. markForCheck() requests a scheduled check.
  //
  // 8. detectChanges() performs an explicit local check.
  //
  // 9. detach() and reattach() provide specialized
  //    control over ordinary change detection traversal.
  //
  // 10. Prefer predictable reactive updates and introduce
  //     manual optimizations only when necessary.
  //
  // ======================================================
  