import { PaginatedResponse } from "./paginated-response";

export interface Customer {
    first_name: string,
    last_name: string,
    email: string,
    company?: string,
    handle: string,
    created: string,
}

export type CustomerListResponse = PaginatedResponse<Customer>