import { HttpInterceptorFn } from '@angular/common/http';
export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const t = localStorage.getItem('jwt_token');
  if(t){ req = req.clone({ setHeaders: { Authorization: 'Bearer ' + t } }); }
  return next(req);
};
