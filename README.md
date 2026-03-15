# Frisbii Subscription Management Dashboard

A small subscription management dashboard built with **Angular** that integrates with the **Frisbii API**.

The application allows browsing customers, viewing customer details, inspecting invoices and subscriptions, and managing subscription lifecycle actions.

---

## Tech Stack

- Angular
- Angular Signals
- RxJS
- Angular Router
- Angular HTTP Client
- SCSS
- Angular CDK
- Angular Testing Utilities

---

## Features

### Customer List

Displays a list of customers including:

- Handle
- Name
- Email
- Company
- Created date

Capabilities:

- Search customers by handle
- Loading state
- Error handling
- Pagination using API `next_page_token`

---

### Customer Detail

Customer detail page includes:

#### Customer Information

- Handle
- Name
- Email
- Company
- Created date

---

#### Invoices

Displays customer's invoices including:

- Handle
- State (visual badge)
- Amount with currency
- Created date

Supports:

- Loading state
- Error state
- Empty state
- Pagination

---

#### Subscriptions

Displays customer's subscriptions including:

- Handle
- Plan handle
- State (visual badge)
- Created date

Actions:

- Pause subscription
- Unpause subscription

---

## UI Features

- Dark / Light theme toggle
- Toast notifications
- Loading / Error / Empty UI states
- Breadcrumb navigation
- Active route styling
- 404 page for invalid routes

---

## Project Structure

The project follows a **feature-based architecture**.

```
src/app
│
├── core
│   ├── interceptors
│   └── models
│
├── features
│   └── customers
│       ├── pages
│       ├── services
│       └── store
│
└── shared
    └── components
```

### Core

Contains global application logic:

- API models
- HTTP interceptors
- shared types

### Features

Feature modules responsible for application functionality such as:

- Customer list
- Customer detail

### Shared

Reusable UI components such as:

- Loading state
- Error state
- Empty state
- State badge
- Toast notifications
- Sidebar layout

---

## State Management

State management is implemented using **Angular Signals**.

Signals are used to manage:

- customer lists
- pagination tokens
- loading states
- error states

Computed signals are used for derived state such as pagination availability.

---

## API Integration

The application integrates with the **Frisbii API**.

Authentication is handled via an **HTTP interceptor** that attaches the API key to all requests.

Example header:

```
Authorization: Basic <encoded-api-key>
```

---

## Running the Project

Install dependencies:

```
npm install
```

Start the development server:

```
ng serve
```

Application runs at:

```
http://localhost:4200
```

---

## Environment Configuration

To run the application, you need to provide your Frisbii API key.

Update the environment configuration:

src/environments/environment.ts

Example:

export const environment = {
  apiKey: 'YOUR_API_KEY'
}

For security reasons, the API key is not included in this repository.

---

## Running Tests

Run unit tests with:

```
ng test
```

Unit tests were implemented for:

- CustomerService
- InvoiceService
- SubscriptionService

Tests verify:

- HTTP requests
- query parameters
- request methods
- API endpoints

---

## Architecture Decisions

Several architectural decisions were made to keep the application simple and maintainable.

- Angular Signals were used for state management to avoid introducing a heavier state library.
- API communication is isolated in services to keep components focused on UI logic.
- Reusable UI states (loading, error, empty) were extracted into shared components.
- Pagination is implemented using the API's `next_page_token`.

---

## Challenges

One challenge was handling pagination using the API's `next_page_token`.  
To solve this, pagination state was managed in the store using signals while preserving previously loaded data.

Another challenge was designing reusable UI states.  
Dedicated components were created for loading, empty, and error states to ensure consistent UI behaviour.

---

## AI Usage

AI tools (ChatGPT) were used occasionally during development to discuss implementation approaches and clarify certain Angular concepts such as Signals and RxJS usage.

AI was also helpful when implementing some reusable UI components.

All core application logic, architectural decisions, and API integrations were implemented manually.

---

## Possible Improvements

Potential improvements for future iterations:

- additional unit test coverage
- improved mobile responsiveness
- accessibility improvements
- UI polish and animations

---

## API Documentation

Frisbii API documentation:

https://docs.frisbii.com/reference/