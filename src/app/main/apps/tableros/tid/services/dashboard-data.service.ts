import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment.development';
import { catchError, retry, takeUntil } from 'rxjs/operators';
import { Observable, throwError, Subject } from 'rxjs';
import { AuthService } from 'app/main/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class DashboardDataService {
  
  private _unsubscribeAll: Subject<void> = new Subject<void>();

  constructor(
    private http: HttpClient,
    private _auth: AuthService
  ) {}

  getDataFromAPI(body: any): Observable<any> {
    const maxRetries = 3;
    const url: string = `${environment.api_server}dash-all/get-data`;
    const headers = new HttpHeaders({
      'auth-token': this._auth.token,
      'system_id': environment.system_identifier
    });

    return this.http.post(url, body, { headers }).pipe(
      retry(maxRetries),
      takeUntil(this._unsubscribeAll),
      catchError(this.handleError)
    );
  }

  getQuery(): Observable<any> {
    const url: string = `${environment.api_server}dash-all/get-query`;
    const headers = new HttpHeaders({
      'auth-token': this._auth.token,
      'system_id': environment.system_identifier,
    });
    return this.http.get(url, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Request Error:', error);
    if (error.status === 500) {
      // Manejo específico para errores 500
      return throwError('Internal Server Error occurred');
    } else {
      // Otros errores HTTP
      return throwError('Unexpected error occurred');
    }
  }

  ngOnDestroy(): void {
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
}
