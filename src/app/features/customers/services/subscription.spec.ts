import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { SubscriptionService } from './subscription.service';

describe('Subscription', () => {
  let service: SubscriptionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SubscriptionService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(SubscriptionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should pause subscription', () => {
    service.pauseSubscription('sub-001').subscribe((response) => {
      expect(response).toEqual({});
    });

    const req = httpMock.expectOne(
      'https://api.frisbii.com/v1/subscription/sub-001/on_hold'
    );

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({});

    req.flush({});
  });

  it('should unpause subscription', () => {
    service.unpauseSubscription('sub-001').subscribe((response) => {
      expect(response).toEqual({});
    });

    const req = httpMock.expectOne(
      'https://api.frisbii.com/v1/subscription/sub-001/reactivate'
    );

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({});

    req.flush({});
  });
});