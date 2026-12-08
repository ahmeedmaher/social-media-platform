
import { HttpInterceptorFn } from '@angular/common/http';

export const headerinterInterceptor: HttpInterceptorFn = (req, next) => {

  if (localStorage.getItem('token') != null) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

  return next(req);
};
