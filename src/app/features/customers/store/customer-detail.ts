import { computed, inject, Injectable, signal } from "@angular/core";
import { CustomerService } from "../services/customer.service";
import { Customer } from "../../../core/models/customer";
import { InvoiceService } from "../services/invoice.service";
import { Invoice } from "../../../core/models/invoice";
import { SubscriptionService } from "../services/subscription.service";
import { Subscription } from "../../../core/models/subscription";
import { Toast } from "../../../shared/components/toast/toast";
import { ToastService } from "../services/toast.service";

@Injectable({
    providedIn: 'root'
})

export class CustomerDetailStore {


    private customerService = inject(CustomerService)
    private invoiceService = inject(InvoiceService)
    private subscriptionService = inject(SubscriptionService)
    private toast = inject(ToastService)


    customer = signal<Customer | null>(null)
    loadingCustomer = signal(false)

    error = signal<string | null>(null)

    invoices = signal<Invoice[]>([])
    nextPageTokenInvoice = signal<string | null>(null)
    loadingInvoice = signal(false)
    loadingMoreInvoice = signal(false) // for controlling scroll after clicking load more button

    subscriptions = signal<Subscription[]>([])
    nextPageTokenSubscription = signal<string | null>(null)
    loadingSubscription = signal(false)
    loadingMoreSubscription = signal(false)

    hasMoreInvoices = computed(() => !!this.nextPageTokenInvoice())
    hasMoreSubscriptions = computed(() => !!this.nextPageTokenSubscription())

    loadCustomer(handle:string) {
        this.loadingCustomer.set(true)
        this.error.set(null)

        this.customerService.getCustomer(handle).subscribe({
            next: (response) => {
                this.customer.set(response)
                this.loadingCustomer.set(false)
            },
            error: () => {
                this.error.set('Failed to load customer')
                this.loadingCustomer.set(false)
            }
        })
    }

    loadInvoices(handle:string) {

        this.loadingInvoice.set(true)
        this.error.set(null)

        this.invoiceService
        .getInvoices({
            customer: handle,
            size: 20
        })
        .subscribe({
            next: (response) => {
                this.invoices.set(response.content) 
                this.nextPageTokenInvoice.set(response.next_page_token ?? null)
                this.loadingInvoice.set(false)
            },
            error: () => {
                this.error.set('Failed to load invoices')
                this.loadingInvoice.set(false)
            }
        })
    }

    loadMoreInvoices(handle:string) {
        if (!this.nextPageTokenInvoice()) return

        this.loadingMoreInvoice.set(true)
        this.error.set(null)

        this.invoiceService
        .getInvoices({
            customer: handle,
            size: 20,
            nextPageToken: this.nextPageTokenInvoice()!,
        })
        .subscribe({
            next: (response) => {
                this.invoices.set([
                    ...this.invoices(),
                    ...response.content
                ])
                this.nextPageTokenInvoice.set(response.next_page_token ?? null)
                this.loadingMoreInvoice.set(false)
            },
            error: () => {
                this.error.set('Failed to load more invoices')
                this.loadingMoreInvoice.set(false)
            }
        })
    }

    loadSubscriptions(handle:string) {
        this.loadingSubscription.set(true)
        this.error.set(null)

        this.subscriptionService
        .getSubscriptions({
            customer: handle,
            size: 20
        })
        .subscribe({
            next: (response) => {
                this.subscriptions.set(response.content)
                this.nextPageTokenSubscription.set(response.next_page_token ?? null)
                this.loadingSubscription.set(false)
            }
            ,
            error: () => {
                this.error.set('Failed to load subscriptions')
                this.loadingSubscription.set(false)
            }
        })
    }

    loadMoreSubscriptions(handle:string) {
        if (!this.nextPageTokenSubscription()) return

        this.loadingMoreSubscription.set(true)
        this.error.set(null)

        this.subscriptionService
        .getSubscriptions({
            customer: handle,
            size: 20,
            nextPageToken: this.nextPageTokenSubscription()!,
        })
        .subscribe({
            next: (response) => {
                this.subscriptions.set({
                    ...this.subscriptions(),
                    ...response.content
                })
                this.nextPageTokenSubscription.set(response.next_page_token ?? null)
                this.loadingMoreSubscription.set(false)
            },
            error: () => {
                this.loadingMoreSubscription.set(false)
            }
        })
    }

    pauseSubscription(subscriptionHandle:string, customerHandle:string) {
        this.subscriptionService.pauseSubscription(subscriptionHandle)
        .subscribe({
            next: () => {
                this.toast.success('Subscription paused successfully')
                this.loadSubscriptions(customerHandle)
            },
            error: () => {
                this.error.set('Failed to pause subscription')
                this.toast.error('Failed to pause subscription')
            }
        })
    }

    unpauseSubscription(subscriptionHandle:string, customerHandle:string) {
        this.subscriptionService.unpauseSubscription(subscriptionHandle)
        .subscribe({
            next: () => {
                this.toast.success('Subscription active successfully')
                this.loadSubscriptions(customerHandle)
            },
            error: () => {
                this.error.set('Failed to unpause subscription')
                this.toast.error('Failed to unpause subscription')
            }
        })
    }

}