import { HttpClient, HttpErrorResponse  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { catchError } from 'rxjs/operators';
import { throwError, Observable } from 'rxjs';
import {
  IHomePageData,
  IBanner,
  INavItems
} from '../website/home/home-page-intrfaces'

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  protected baseUrl = environment.apiBaseUrl;
  constructor(
    protected http : HttpClient
  ) { }

  /**
   * 
   * @returns 
   */
  getHomePageData():Observable<IHomePageData> {
    return this.http.get<IHomePageData>(`${this.baseUrl}/home-page`)
      .pipe(
        catchError(this.errorHandler)
      )
  }
  getHomePageCategoryData():Observable<IHomePageData> {
    return this.http.get<IHomePageData>(`${this.baseUrl}/home-page/categories`)
      .pipe(
        catchError(this.errorHandler)
      )
  }
  /**
   * 
   * @returns 
   */
  getBanner():Observable<IBanner>{
    return this.http.get<IBanner>(`${this.baseUrl}/home-banner`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getSmallBanner(){
    return this.http.get(`${this.baseUrl}/home-small-banner`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getCategory():Observable<INavItems>{
    return this.http.get<INavItems>(`${this.baseUrl}/nav/items`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  /**
   * 
   * @param error 
   * @returns 
   */
   getFilters(data:string){
    return this.http.get(`${this.baseUrl}/filter/${data}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
   /**
   * 
   * @param error 
   * @returns 
   */
    getFilterAuthors(uuid:string,page: number){
      return this.http.get(`${this.baseUrl}/author/${uuid}/books?page=${page}`)
      .pipe(
        catchError(this.errorHandler)
      )
    }
       /**
   * 
   * @param error 
   * @returns 
   */
        getAuthors(){
          return this.http.get(`${this.baseUrl}/authors`)
          .pipe(
            catchError(this.errorHandler)
          )
        }
  /**
   * 
   * @param error 
   * @returns 
   */
   getBestSelles(){
    return this.http.get(`${this.baseUrl}/best-sells`)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  getAllStore(page:number){
    return this.http.get(`${this.baseUrl}/manage-store`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
/**
* 
* @param error 
* @returns  throwError errors
*/
  errorHandler(error: HttpErrorResponse) {
    return throwError(error.error);
  }
}
