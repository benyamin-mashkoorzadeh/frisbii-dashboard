import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Customer, CustomerListResponse } from '../../../core/models/customer';

type GetCustomersParams = {
  handle?: string;
  size?: number;
  nextPageToken?: string;
};

@Injectable({
  providedIn: 'root',
})

export class CustomerService {

  http = inject(HttpClient)

  getCustomers(paramsObj: GetCustomersParams = {}) {
    const url = 'https://api.frisbii.com/v1/list/customer'
    let params = new HttpParams()

    if (paramsObj.handle) {
      params = params.set('handle_prefix', paramsObj.handle) // set name keyword for searchi
    }

    if (paramsObj.size) {
      params = params.set('size', paramsObj.size.toString())
    }

    if (paramsObj.nextPageToken) {
      params = params.set('next_page_token', paramsObj.nextPageToken)
    }
    
    return this.http.get<CustomerListResponse>(url, {params})
  }

  getCustomer(handle:string) {
    const url = `https://api.frisbii.com/v1/customer/${handle}`

    return this.http.get<Customer>(url)
  }
}
