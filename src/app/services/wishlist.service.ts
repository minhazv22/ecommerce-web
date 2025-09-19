import { Injectable } from '@angular/core';
import { HttpClient,HttpErrorResponse,HttpHeaders   } from '@angular/common/http';
import { throwError, Observable} from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  protected baseUrl = environment.apiBaseUrl;
  constructor(
    protected http : HttpClient
  ) { }

  wishListItem()
  {
    return this.http.get(`${environment.apiBaseUrl}/customer/account/wish-list`)
    .pipe(
      catchError(this.errorHandler)
    )
  } 

  addWishListItem(uuid)
  {
    return this.http.get(`${environment.apiBaseUrl}/customer/account/add-wish-list/${uuid}`)
    .pipe(
      catchError(this.errorHandler)
    )
  } 

  DeleteWishListItem(uuid:string)
  {
    return this.http.delete(`${environment.apiBaseUrl}/customer/account/wish-list/${uuid}`)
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

}
