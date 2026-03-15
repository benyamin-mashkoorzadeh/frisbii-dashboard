import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs';
import { CustomerDetailStore } from '../../store/customer-detail';
import { DatePipe, Location } from '@angular/common';
import { StateBadge } from "../../../../shared/components/state-badge/state-badge";
import { EmptyState } from "../../../../shared/components/empty-state/empty-state";
import { LoadingState } from "../../../../shared/components/loading-state/loading-state";
import { ErrorState } from "../../../../shared/components/error-state/error-state";

@Component({
  selector: 'app-customer-detail',
  imports: [DatePipe, StateBadge, EmptyState, LoadingState, ErrorState],
  templateUrl: './customer-detail.html',
  styleUrl: './customer-detail.scss',
})
export class CustomerDetail {
  activeTab = signal<'overview' | 'invoices' | 'subscriptions'>('overview')
  private route = inject(ActivatedRoute)
  private location = inject(Location)
  store = inject(CustomerDetailStore)
  handle$ = this.route.paramMap.pipe(
    map(params => params.get('handle')),
    filter((handle): handle is string => !!handle) // ensure handle exists before loading customer data
  )

  ngOnInit() { // when route handle changes, reload all customer-related data
    this.handle$.subscribe(handle => {
      this.store.loadCustomer(handle)
      this.store.loadInvoices(handle)
      this.store.loadSubscriptions(handle)
    })
  }

  goBack() {
    this.location.back()
  }
}
