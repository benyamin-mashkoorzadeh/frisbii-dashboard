import { computed, inject, Injectable, signal } from "@angular/core";
import { CustomerService } from "../services/customer.service";
import { Customer } from "../../../core/models/customer";

@Injectable({
    providedIn: 'root'
})

export class CustomerListStore {
    private customerService = inject(CustomerService)

    customers = signal<Customer[]>([])
    loading = signal(true)
    hasLoaded = signal(false) // controlling empty state at the first time loading customers
    error = signal<string | null>(null)
    searchHandle = signal('')
    
    nextPageToken = signal<string | null>(null)
    loadingMore = signal(false) // for controlling scroll after clicking load more button

    hasCustomer = computed(() => this.customers.length > 0)
    hasNextPage = computed(() => !!this.nextPageToken())

    loadCustomers() {
        this.loading.set(true)
        this.error.set(null)

        this.customerService
        .getCustomers({
            handle: this.searchHandle()
        })
        .subscribe({
            next: (response) => {
                this.customers.set(response.content)
                this.nextPageToken.set(response.next_page_token ?? null)
                this.loading.set(false)
                this.hasLoaded.set(true)
            },
            error: () => {
                this.error.set('Failed to load customers')
                this.loading.set(false)
                this.hasLoaded.set(true)
            }
        })
    }

    searchCustomers(term:string) {
        this.searchHandle.set(term)
        this.loadCustomers()
    }

    loadMoreCustomers() {
        if (!this.nextPageToken())
            return

        this.loadingMore.set(true)
        this.error.set(null)

        this.customerService
        .getCustomers({
            handle: this.searchHandle(),
            nextPageToken: this.nextPageToken() ?? undefined
        })
        .subscribe({
            next: (response) => {
                this.customers.set([
                    ...this.customers(),
                    ...response.content
                ])
                this.nextPageToken.set(response.next_page_token ?? null)
                this.loadingMore.set(false)
            },
            error: () => {
                this.error.set('Failed to load more customers')
                this.loadingMore.set(false)
            }
        })
    }
    


}