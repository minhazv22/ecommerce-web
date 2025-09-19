import { Injectable } from '@angular/core';
import { HttpClient,HttpErrorResponse,HttpHeaders   } from '@angular/common/http';
import { throwError, Observable} from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ILoginResponse } from '../website/home/home-page-intrfaces';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  protected url =`${environment.apiBaseUrl}/customer/account/login`;

  constructor(protected http:HttpClient) { }

/**
 * user login 
 * @param customer 
 * @returns 
 */
  customerLogin(customer:{email:string,password:string}):Observable<ILoginResponse>
  {
    return  this.http.post<ILoginResponse>(this.url,customer)
      .pipe(
        catchError(this.errorHandler)
    );
  }
  reset(data):Observable<ILoginResponse>
  {
    return  this.http.post<ILoginResponse>(`${environment.apiBaseUrl}/forgot-password`,data)
      .pipe(
        catchError(this.errorHandler)
    );
  }
  update(data,email,token):Observable<ILoginResponse>
  {
    return  this.http.post<ILoginResponse>(`${environment.apiBaseUrl}/reset-password/${email}/${token}`,data)
      .pipe(
        catchError(this.errorHandler)
    );
  }
  /**
 * user login 
 * @param customer 
 * @returns 
 */
   socialLogin(customer:{email:string,name:string}):Observable<ILoginResponse>
   {
     return  this.http.post<ILoginResponse>(`${environment.apiBaseUrl}/customer/account/social/login`,customer)
       .pipe(
         catchError(this.errorHandler)
     );
   }
  customerRegistration(data: any)
  {
    return this.http.post(`${environment.apiBaseUrl}/customer/account/registration`, data)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  customerLogout()
  {   
   
    return  this.http.delete(`${environment.apiBaseUrl}/customer/account/logout`)
      .pipe(
        catchError(this.errorHandler)
    );
  }
  updateCustomer(data){
    return this.http.post(`${environment.apiBaseUrl}/customer/account/update`, data)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  updateCustomerInformation(data){
    console.log(data);
    return this.http.post(`${environment.apiBaseUrl}/customer/account/updateInformation`, data)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  /**
   * 
   * @param error 
   * @returns  throwError errors
   */
  errorHandler(error: HttpErrorResponse)
  {
    return throwError(error);
  }

  /**
   * give local storage token
   * @returns string
   */
  getToken():string
  {
    return localStorage.getItem('customerToken');
  }

  /**
   * local sorage token set or not
   * @returns boolen
   */
  hasToken():boolean
  {
    return !!localStorage.getItem('customerToken');
  }
/**
 * check token validation
 */
  validToken()
  {
    let header = new HttpHeaders({ "Authorization": "Bearer "+this.getToken()});
    const requestOptions = {  headers: header};
   return this.http.get<any>(`${environment.apiBaseUrl}/customer/token-validity`,requestOptions)

  } 
}
