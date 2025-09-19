import { Injectable } from '@angular/core';
import { HttpClient,HttpErrorResponse,HttpHeaders   } from '@angular/common/http';
import { throwError, Observable} from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  protected baseUrl = environment.apiBaseUrl;
  public orderNo:any;
  constructor(
    protected http : HttpClient
  ) { }

  orderItem()
  {
    return this.http.get(`${environment.apiBaseUrl}/customer/account/order`)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  trackOrderData(order_no?:string){

    order_no = order_no== ''?this.orderNo: order_no;
    if (order_no == '') return ;
    return this.http.get(`${environment.apiBaseUrl}/customer/account/${order_no}/trackOrder`)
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
