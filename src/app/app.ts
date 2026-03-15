import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from "./shared/components/sidebar/sidebar";
import { CustomerService } from './features/customers/services/customer.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  customerService = inject(CustomerService)
  protected readonly title = signal('frisbii-dashboard');

  constructor() {
    this.customerService.getCustomers()
    .subscribe(res => {
      console.log('CUSTOMER RESPONSE:', res);
      console.log('CUSTOMER ARRAY:', res.content);
    })
  }

}
