import { Component, inject, signal } from '@angular/core';
import { CustomerListStore } from '../../store/customer-list';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from "@angular/router";
import { DatePipe } from '@angular/common';
import { EmptyState } from "../../../../shared/components/empty-state/empty-state";
import { LoadingState } from "../../../../shared/components/loading-state/loading-state";
import { ErrorState } from "../../../../shared/components/error-state/error-state";

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [RouterLink, DatePipe, EmptyState, LoadingState, ErrorState],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList {
  store = inject(CustomerListStore)
  searchHandle = signal('')
  private searchHandle$ = toObservable(this.searchHandle)

  ngOnInit() {
     this.searchHandle$
    .pipe(
      debounceTime(500), // debounce input to avoid sending a request on every keystroke
      distinctUntilChanged() // avoid sending duplicate requests
    ) 
    .subscribe(term => {
      this.store.searchCustomers(term)
    })
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value
    this.searchHandle.set(value)
  }  
}
