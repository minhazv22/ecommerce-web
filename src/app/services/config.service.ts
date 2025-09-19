import { HttpClient } from '@angular/common/http';
import { HtmlTagDefinition } from '@angular/compiler';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  public user:any = null ;
  public liveItems : number;
  constructor(
    protected _authService : AuthService,
    protected http : HttpClient
  ) { }

  async allFunction(){
    if(this._authService.hasToken()){
    await  this.loginUser();
    }
    await this.liveItem();
  }
 
  /**
 * 
 * @returns get log in User
 */
 async loginUser(){
    await  this.http.get<any>(`${environment.apiBaseUrl}/customer/account/authenticate`).toPromise()
    .then((data)=>{
      this.user=data.user;
    }).catch((error)=>{
      localStorage.removeItem('customerToken')
    })
    
  }
  getuser(){
    return this.user
  }
 async liveItem(){
    await  this.http.get<any>(`${environment.apiBaseUrl}/live-items`).toPromise()
    .then((data)=>{
      this.liveItems=data;
    }).catch((error)=>{
      
    })
  }
}
