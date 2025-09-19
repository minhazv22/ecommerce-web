import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    protected _authService :AuthService,
    protected router : Router,
    protected toastr : ToastrService
  ){

  }
  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return  this._authService.validToken().toPromise().then(data=>{
      if(data){ 
        return true;
        }
    }).catch(error=> {
        localStorage.removeItem('customerToken')
         this.router.navigate(['/login'])
        return false;
    })
  }
  
}
