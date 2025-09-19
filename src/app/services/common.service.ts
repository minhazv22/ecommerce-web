import { catchError } from 'rxjs/operators';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  protected baseUrl = environment.apiBaseUrl;
  public toggleSide = false;
  public toggleCart = false;
  constructor(
    protected http : HttpClient
  ) { }
 
  createOrderGuest(data) {
    return this.http.post(`${environment.apiBaseUrl}/true/createOrder`, data)
      .pipe(
        catchError(this.errorHandler)
      )
  }
  createOrder(data) {
    return this.http.post(`${environment.apiBaseUrl}/customer/account/create`, data)
      .pipe(
        catchError(this.errorHandler)
      )
  }
  createRating(data){
    return this.http.post(`${environment.apiBaseUrl}/customer/account/createRating`, data)
      .pipe(
        catchError(this.errorHandler)
      )
  }

  createSubscriber(data){
    return this.http.post(`${environment.apiBaseUrl}/subscribe`, data)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  getAllRatings(slug:string,isbnNumber) {
    return this.http.get(`${this.baseUrl}/${slug}/${isbnNumber}/rating`).pipe(
      catchError(this.errorHandler)
    );

  }
  errorHandler(error: HttpErrorResponse) {
    return throwError(error);
  }

  // toogle sidebar

  toggleSidebar(){
    this.toggleSide = !this.toggleSide;
  }

  scrollTop(top){
    document.getElementById(top).scrollIntoView( {block: "start", behavior: "smooth"} );
  }
}
