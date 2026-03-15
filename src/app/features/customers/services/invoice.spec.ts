import { TestBed } from '@angular/core/testing';

import { InvoiceService } from './invoice.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { InvoiceListResponse } from '../../../core/models/invoice';

describe('Invoice', () => {
  let service: InvoiceService
  let httpMock: HttpTestingController

  const baseUrl = 'https://api.frisbii.com/v1/list/invoice'

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        InvoiceService, 
        provideHttpClient(), 
        provideHttpClientTesting()
      ]
    })

    service = TestBed.inject(InvoiceService)
    httpMock = TestBed.inject(HttpTestingController)
  })

  afterEach(() => {
    httpMock.verify()
  })

  it('should fetch invoices for a customer', () => {
    const mockResponse: InvoiceListResponse = {
      content: [],
      size: 0,
      count: 0
    }

    service.getInvoices({ customer: 'cust-001' }).subscribe(response => {
      expect(response).toEqual(mockResponse)
    })

    const req = httpMock.expectOne(req => req.url === baseUrl)

    expect(req.request.method).toBe('GET')
    expect(req.request.params.get('customer')).toBe('cust-001')

    req.flush(mockResponse)
  })
})
