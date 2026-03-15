export interface PaginatedResponse<T> {
    size: number
    count: number
    content: T[]
    next_page_token?: string
}