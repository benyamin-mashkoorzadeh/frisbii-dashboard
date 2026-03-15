import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SubscriptionListResponse } from '../../../core/models/subscription';

type GetSubscriptionsParams = {
  customer?: string,
  size?: number,
  nextPageToken?: string
}

@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  http = inject(HttpClient)

  getSubscriptions(paramsObj: GetSubscriptionsParams = {}) {
    const url = 'https://api.frisbii.com/v1/list/subscription'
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

    return this.http.get<SubscriptionListResponse>(url, {params})
  }

  pauseSubscription(handle:string) {
    const url = `https://api.frisbii.com/v1/subscription/${handle}/on_hold`

    return this.http.post(url, {})
  }

  unpauseSubscription(handle:string) {
    const url = `https://api.frisbii.com/v1/subscription/${handle}/reactivate`

    return this.http.post(url, {})
  }
}
