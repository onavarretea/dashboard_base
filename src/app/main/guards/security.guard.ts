import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from 'app/main/services/auth.service';
import { Route } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SecurityGuard  {

  constructor(private auth: AuthService, private route: Router) {

  }

  canLoad(route: Route): Observable<boolean> | Promise<boolean> | boolean {
    return this.auth.validateToken();
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    return this.auth.validateToken();
  }
  
}
