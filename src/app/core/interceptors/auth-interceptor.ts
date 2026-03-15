import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const encoded = btoa(`${environment.apiKey}:`) // encode the API key in Base64 for Basic Authentication

  const newReq = req.clone({
    setHeaders: {
      Authorization: `Basic ${encoded}` // attach Basic Authentication header to all API requests
    }
  })
  return next(newReq);
};
