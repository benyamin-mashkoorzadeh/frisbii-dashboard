import { PaginatedResponse } from "./paginated-response"

export interface Invoice {
  handle: string
  customer: string
  state: string
  amount: number
  number: number
  currency: string
  due: string
}

export type InvoiceListResponse = PaginatedResponse<Invoice>

