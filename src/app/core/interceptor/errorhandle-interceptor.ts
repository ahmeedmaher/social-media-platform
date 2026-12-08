
import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorhandleInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      error.message = error.error?.message || 'صلي على سيدنا النبي';

      return throwError(() => error);
    })
  );
};
