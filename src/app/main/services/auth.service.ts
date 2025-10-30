import { Options, Componente } from './../interfaces/interfaces';
import { environment } from './../../../environments/environment';
import { Injectable, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, Subject, Subscription, throwError } from 'rxjs';
import { catchError, takeUntil } from 'rxjs/operators';
import { UiService } from './ui.service';
import { DataService } from './data.service';
import { Favorites, Features } from '../models/security.model';
import { SocketService } from './socket.service';
import { Router } from '@angular/router';
import * as forge from 'node-forge';


@Injectable({
  providedIn: 'root'
})
export class AuthService  implements  OnInit, OnDestroy {

  public token;
  public user: any = {};
  public userImageUrl = '';
  public rememberSession = false;
  public notificationsEnabled = false;
  public notificationSubscriptionHash: '';
  public appOptions: Options[] = [];
  notifier = new Subject();
  public isSocketConnected: boolean;
  public connectSubs: Subscription;
  public changePasswordRequired = false;
  private navigation = [
    {
      'title': 'DASHBOARDS',
      'type': 'group',
      'children': [
        {
          'title': 'Principal',
          'type': 'item',
          'icon': 'insert_chart_outlined',
          'url': '/apps/tableros/principal',
        },
        {
          'title': 'Divisiones',
          'type': 'item',
          'icon': 'map',
          'url': '/apps/tableros/divisiones',
        }
      ]
    },
    {
      'title': 'Tablero Indicadores Divisionales',
      'type': 'group',
      'icon': 'map',
      'children': [
        {
          'title': 'TID',
          'type': 'item',
          'icon': 'table_chart',
          'url': '/apps/tableros/tid',
        },
      ]
    },
    {
      'title': 'GRMD',
      'type': 'item',
      'icon': 'map',
      'url': '/apps/tableros/grmd',
    }
  ];
  favorites: Favorites[];
  features: Features[];
  @Output() menu = new EventEmitter<any>();

  private _unsubscribeAll: Subject<any>;


  constructor(
    private httpClient: HttpClient,
    private router: Router,
    private ds: DataService,
    public ws: SocketService,
    public ui: UiService
  ) { 
    this._unsubscribeAll = new Subject();

  }

  ngOnInit(): void {}

  ngOnDestroy(): void
  {
      // Unsubscribe from all subscriptions
      this._unsubscribeAll.next();
      this._unsubscribeAll.complete();
  }


  // login(data: { email: string, password: string }): Promise<any> {
  //   return new Promise((resolve, reject) => {
  //     const url: string = `${environment.api_server}access/login`;
  //     const headers = new HttpHeaders({
  //       'Content-Type': 'application/json',
  //       'Authorization': 'Basic ' + window.btoa(`${data.email}:${data.password}`),
  //       'system_id': environment.system_identifier
  //     });

  //     this.httpClient.post(url, data, { headers }).subscribe((response: any) => {
  //       resolve(response);
  //     }, reject);

  //   });
  // }


  login(data: { email: string, password: string }): Promise<any> {
    return new Promise( async (resolve, reject) => {

      const domain: string  = '';
      const microsoftUniqueId: string =  '';
      const microsoftAccessToken: string = '';

      try {
        // Obtén la clave pública del backend
        const key: any = await this.getPublicKey();
        const sep: string = '~|~'

        // Cifra las credenciales
        const encryptedCredentials = this.encryptCredentials(
          key,
          `${data.email}${sep}${data.password}${sep}${domain}${sep}${microsoftAccessToken}${sep}${environment.system_identifier}`
        );


        // Envía las credenciales cifradas al backend
        const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
        const body = { keyId: JSON.parse(key).keyId, encryptedCredentials };


        this.httpClient
          .post(`${environment.api_server}access/login`, body, { headers, withCredentials: true })
          .subscribe(resolve, reject);
      } catch (error) {
        console.log(error);
        reject(error);
      }

    });
  }

  private getPublicKey(): Promise<string> {
    return this.httpClient
      .get(`${environment.api_server}keys/public-key`, { responseType: 'text' })
      .toPromise();
  }
  
    /**
   * Cifra las credenciales con la clave pública usando RSA.
   */
  private encryptCredentials(publicKeyPem: string, credentials: string): string {
      try {
        // Limpiar la clave pública eliminando saltos de línea y espacios innecesarios
     // Limpiar la clave pública
      const cleanedPublicKeyPem = publicKeyPem.replace(/\\r\\n/g, '\n').trim();
    
      // Convertir a PublicKey
      const publicKey = forge.pki.publicKeyFromPem(cleanedPublicKeyPem);
    
      // Cifrar las credenciales usando RSA-OAEP con SHA-256
      const encrypted = publicKey.encrypt(credentials, 'RSA-OAEP', {
        md: forge.md.sha256.create(), // Hash SHA-256
      });
    
      return forge.util.encode64(encrypted); // Codificar en Base64
      } catch (error) {
        console.error('Error al cifrar credenciales:', error);
        throw new Error('Fallo en el cifrado de credenciales.');
      }
  }

  getAuthType() {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders(
        {
          'system_id': environment.system_identifier,
          'Content-Type': 'application/json'
        }
      );
      this.httpClient.get(`${environment.api_server}config/get-auth-type`, { headers }).subscribe((response: any) => {
        resolve(response);
      }, reject);

    });
  }

  async closeSession() {
    await localStorage.removeItem('remember-session');
    await localStorage.removeItem('authToken');

    this.token = '';
    this.rememberSession = false;

    this.httpClient.post(`${environment.api_server }access/logout`, {})
    .pipe(takeUntil(this._unsubscribeAll))
    .subscribe(() => {
        console.log('Sesión cerrada.');
        this.ws.logoutWs();
    }, error => {
        console.error('Error al cerrar sesión:', error);
    });
    
  }

  changePwdReset(data: any, token: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders({
        'system_id': environment.system_identifier,
        'auth-reset-token': token
      });
      this.httpClient.post(`${environment.api_server}access/change-pwd-reset`, data, { headers }).subscribe((response: any) => {
        resolve(response);
      }, reject);

    });
  }

  changePwd(data: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders({
        'system_id': environment.system_identifier,
        'auth-token': this.token
      });
      this.httpClient.post(`${environment.api_server}access/change-pwd`, data, { headers }).subscribe((response: any) => {
        resolve(response);
      }, reject);

    });
  }

  resetPassword(data: { email: string, username: string }): Promise<any> {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders({ system_id: environment.system_identifier });
      this.httpClient.post(`${environment.api_server}access/reset-pwd`, data, { headers }).subscribe((response: any) => {
        resolve(response);
      }, reject);

    });
  }

  async saveToken(token: string, remember: boolean = true) {
    this.token = 'no-token';
    localStorage.setItem('authToken', this.token);
    if (remember) {
      this.saveRememberSession();
    }
  }

  async saveRememberSession() {
    this.rememberSession = true;
    await localStorage.setItem('remember-session', 'true');
  }

  async clearRememberSession() {
    this.rememberSession = false;
    await localStorage.setItem('remember-session', 'false');
  }

  getToken() {
    return new Promise((resolve, reject) => {
      localStorage.get('authToken').then(async (token) => {
        this.token = await token;
        await resolve(token);
      });
    });
  }

  getNotificationsEnabled() {
    return new Promise((resolve, reject) => {
      localStorage.get('notificationEnabled').then(async (notificationsEnabled) => {
        this.notificationsEnabled = await notificationsEnabled;
        await resolve(notificationsEnabled);
      });
    });
  }

  getNotificationSubscriptionHash() {
    return new Promise((resolve, reject) => {
      localStorage.get('subscription').then(async (notificationSubscriptionHash) => {
        this.notificationSubscriptionHash = await notificationSubscriptionHash;
        await resolve(notificationSubscriptionHash);
      });
    });
  }

  getRememberSession() {
    return new Promise((resolve, reject) => {
      localStorage.get('remember-session').then((data) => {
        resolve(data);
      });
    });
  }

  private async loadStorage() {
    this.token = await localStorage.get('authToken') || this.token || null;
    this.rememberSession = await localStorage.get('remember-session') || this.rememberSession || false;
    this.notificationsEnabled = await localStorage.get('notificationEnabled') || this.notificationsEnabled || false;
    this.notificationSubscriptionHash = await localStorage.get('subscription') || this.notificationSubscriptionHash || '';
  }

  getMenuOpts() {
    return this.httpClient.get<Componente[]>('/assets/data/menu.json');
  }


  async loadToken() {
    this.token = await localStorage.getItem('authToken') || this.token || null;
  }

  // tslint:disable-next-line: adjacent-overload-signatures
  getToken2() {
    return new Promise<string>(async (resolve, reject) => {
      const token = await localStorage.getItem('authToken');
      resolve(token);
    });

  }

  async loadRememberSession() {
    return await localStorage.getItem('remember-session') || this.rememberSession || null;
  }

  async loadNotificationEnabled() {
    this.notificationsEnabled = localStorage.get('notificationEnabled') || this.notificationsEnabled || false;
  }


  async validateToken(): Promise<boolean> {
    try {
      this.token = '';
      // await this.loadToken();
      // if (this.token === null || undefined || '') {
      //   this.router.navigate(['/login'], { replaceUrl: true });
      //   return Promise.resolve(false);
      // }

      this.ws.getPrivileges().pipe(takeUntil(this.notifier)).subscribe((privileges: any) => {
        this.appOptions = privileges;
        this.ds.features = privileges;
        this.ds.getMainMenu(privileges);
      });


      // El getOptions debería llamar a otra ruta de la API para extrar el JSON formateado para esta App Angular
      // y registrar el menu como se hace en esta funcion  getMainMenu()
      // this.ds.getOptions().then( ( obsData ) => {
      //   obsData.pipe(takeUntil(this.notifier)).subscribe( ( opts: any) => {
      //     console.log(opts)
      //     this.ds.features = opts.data;
      //     this.appOptions = opts.data;
      //     this.ds.getMainMenu(opts);
      //   });
      // });
      this.ds.getMainMenu(this.navigation);

      const url: string = environment.api_server + 'user';
      return new Promise<boolean>(resolve => {
        const headers = new HttpHeaders({
          'auth-token': this.token,
          'system_id': environment.system_identifier
        });
        this.httpClient.get(url, { headers }).subscribe(async (response: any) => {
          if (response.ok === true) {
            // this.user = response.data.response;
            this.user = response.data?.response || response.data;
            this.userImageUrl = this.user.avatar;
            resolve(true);
          } else {
            // await localStorage.removeItem('authToken');
            this.router.navigate(['/login'], { replaceUrl: true });
            resolve(false);
          }
        });
      });
    } catch (error) {
      this.router.navigate(['/home'], { replaceUrl: true });
      return Promise.resolve(false);
    }
  }


  async validateResetToken(token: string): Promise<boolean> {

    const url: string = environment.api_server + 'access/change-pwd-reset';

    return new Promise<boolean>(resolve => {
      const headers = new HttpHeaders({
        'auth-reset-token': token,
        'system_id': environment.system_identifier
      });

      this.httpClient.get(url, { headers }).subscribe(async (response: any) => {
        console.log(response);
        if (response.ok === true) {
          this.user = response.data.response;
          if (environment.api_server.substr(environment.api_server.length - 1, 1).includes('/')) {
            this.userImageUrl = environment.api_server.substr(0, environment.api_server.length - 1) + this.user.user_avatar;
          } else {
            this.userImageUrl = environment.api_server + this.user.user_avatar;
          }
          resolve(true);
        } else {

          await localStorage.removeItem('authToken');

          // this.router.navigate(['/login'], { replaceUrl: true });

          resolve(false);
        }
      });
    });
  }

  getFavorites(): Promise<any> {
    return new Promise((resolve, reject) => {
      const url: string = environment.api_server + 'user/favorites';
      const headers = new HttpHeaders({
        'auth-token': this.token,
        'system_id': environment.system_identifier
      });
      this.httpClient.get(url, { headers }).subscribe((response: any) => {
        this.favorites = response.data;
        resolve(this.favorites);
      }, reject);
    }
    );
  }

  getFeatures(): Promise<any> {
    return new Promise((resolve, reject) => {
      const url: string = environment.api_server + 'user/features';
      const headers = new HttpHeaders({
        'auth-token': this.token,
        'system_id': environment.system_identifier
      });
      this.httpClient.get(url, { headers }).subscribe((response: any) => {
        this.features = response.data;
        console.log(this.features);
        resolve(this.features);
      }, reject);
    }
    );
  }




  callCloseSession() {
    this.callCloseSessionConfirm();
  }

  async callCloseSessionConfirm() {

  }
  // nuevas funciones 

  isSessionActive(): Observable<any> {
    return this.httpClient.get(`${environment.api_server}access/session-status`, { withCredentials: true });
  } 

}
