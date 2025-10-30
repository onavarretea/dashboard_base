import { Injectable, OnDestroy } from '@angular/core';
import { environment, environmentDB } from '../../../environments/environment.prod';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Subject, of, throwError } from 'rxjs';
import { catchError, retry, takeUntil } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DashboardDataService implements OnDestroy {
  private _unsubscribeAll: Subject<any>;

  constructor(private _httpClient: HttpClient, private _auth: AuthService) {
    this._unsubscribeAll = new Subject();
  }

  getDataFromAPI(body: any): Promise<any> {
    const maxRetries = 3;

    return new Promise((resolve) => {
      const url: string = (!environmentDB.vpnConnect
        ? environmentDB.api_server
        : environment.api_server) + 'dash-all/get-data';
      const headers = new HttpHeaders({
        'auth-token': this._auth.token,
        'system_id': environment.system_identifier
      });
      this._httpClient.post(url, body, { headers })
        .pipe(
          retry(maxRetries),
          takeUntil(this._unsubscribeAll),
          catchError((error: any) => {
            if (error.status === 500) {
              return of(null);
            } else {
              return throwError(error);
            }
          }),
        )
        .subscribe((response: any) => {
          resolve(response);
      }, () => resolve(null));
    });
  }

  ngOnDestroy(): void {
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
}
