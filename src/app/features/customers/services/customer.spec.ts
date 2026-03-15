import { TestBed } from '@angular/core/testing';

import { CustomerService } from './customer.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { CustomerListResponse } from '../../../core/models/customer';

describe('Customer', () => {
  let service: CustomerService
  let httpMock: HttpTestingController

  const baseUrl = 'https://api.frisbii.com/v1/list/customer'

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CustomerService, provideHttpClient(), provideHttpClientTesting()]
    })
    service = TestBed.inject(CustomerService)
    httpMock = TestBed.inject(HttpTestingController)
  });

  afterEach(() => {
    httpMock.verify()
  })

  it('should fetch customers', () => {
    const mockResponse: CustomerListResponse = {
      content: [
        {
          handle: 'cust-001',
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@example.com',
          company: 'Acme',
          created: '2026-03-03T07:27:12.361+00:00',
        }
      ],
      size: 1,
      count: 1,
    };

    service.getCustomers().subscribe((response) => {
      expect(response).toEqual(mockResponse)
      expect(response.content.length).toBe(1)
      expect(response.content[0].handle).toBe('cust-001')
    })

    const req = httpMock.expectOne(baseUrl)

    expect(req.request.method).toBe('GET')
    // expect(req.request.params.keys().length).toBe(0)

    req.flush(mockResponse)
  })

  it('should send handle_prefix when searching customers by handle', () => {
    const mockResponse: CustomerListResponse = {
      content: [],
      next_page_token: undefined,
      size: 1,
      count: 1,
    }

    service.getCustomers({ handle: 'cust-01' }).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    })

    const req = httpMock.expectOne((request) => request.url === baseUrl);

    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('handle_prefix')).toBe('cust-01');

    req.flush(mockResponse);
  })

  it('should send next_page_token for pagination', () => {
    const mockResponse: CustomerListResponse = {
      content: [],
      next_page_token: 'next-token-123',
      size: 1,
      count: 1,
    };

    service.getCustomers({ nextPageToken: 'token-001' }).subscribe((response) => {
        expect(response).toEqual(mockResponse);
      });

    const req = httpMock.expectOne((request) => request.url === baseUrl);

    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('next_page_token')).toBe('token-001');

    req.flush(mockResponse);
  })
})
