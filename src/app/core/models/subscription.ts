import { PaginatedResponse } from "./paginated-response"

export interface Subscription {
  handle: string
  customer: string
  plan: string
  state: string
  created: string
  activated: string
  expires?: string
}

export type SubscriptionListResponse = PaginatedResponse<Subscription>
