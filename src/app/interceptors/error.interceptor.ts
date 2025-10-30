import { Injectable } from '@angular/core';
import {
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpErrorResponse,
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private router: Router) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(req).pipe(
          catchError((error: HttpErrorResponse | any) => {
            if (error.status === 401) {
              console.warn('Token inválido o expirado. Redirigiendo al login...');
              localStorage.removeItem('remember-session');
              localStorage.removeItem('authToken');
              this.router.navigate(['/login'], { replaceUrl: true });
            } else if (error.status === 403) {
              console.warn('Acceso denegado. Redirigiendo al login...');
              this.router.navigate(['/login'], { replaceUrl: true });
            } else if (error.status === 429) {
              console.warn('Demasiadas solicitudes. Favor intentar mas tarde.');
            } else {
              console.error('Error desconocido:', error.message);
            }
            return throwError(error);
          })
        );
      }
}
