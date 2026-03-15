import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { InvoiceListResponse } from '../../../core/models/invoice';

type GetInvocesParams = {
  customer?: string,
  size?: number,
  nextPageToken?: string
}

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {

  http = inject(HttpClient)
  
  getInvoices(paramsObj: GetInvocesParams = {}) {
    const url = 'https://api.frisbii.com/v1/list/invoice'
    let params = new HttpParams()

    if (paramsObj.customer) {
      params = params.set('customer', paramsObj.customer)
    }

    if (paramsObj.size) {
      params = params.set('size', paramsObj.size)
    }

    if (paramsObj.nextPageToken) {
      params = params.set('next_page_token', paramsObj.nextPageToken)
    }

    return this.http.get<InvoiceListResponse>(url, {params})
  }
}
