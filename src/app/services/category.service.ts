import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  protected baseUrl = environment.apiBaseUrl;

  constructor(protected http : HttpClient) { }

  getCategory()
  {
    return this.http.get(`${environment.apiBaseUrl}/english-book/category`)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  getCategoryBook(slug:string,page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/category/${slug}?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getBannerBook(bannertype:string,slug:string,page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/${bannertype}/banner-books/${slug}?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getSubCategoryBook(uuid:string)
  {
    return this.http.get(`${environment.apiBaseUrl}/sub-category/${uuid}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  getTopChartBook(page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/top-chartbook?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }

  getProductHighlight(page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/product-highlight?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  /**
   * 
   * @param page 
   * @param slug 
   * @returns 
   */
  getFilrterData (page: number,slug:string)
  {
    return this.http.get(`${environment.apiBaseUrl}/${slug}?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getAdvanceFilterData(page:number,param:string){
    return this.http.get(`${environment.apiBaseUrl}/advance/filter/${param}?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getNewRelease(page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/new-release?page=${page}`)
    .pipe(
      catchError(this.errorHandler)
    )
  }
  getBestSellers(page: number)
  {
    return this.http.get(`${environment.apiBaseUrl}/best-seller?page=${page}`)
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
