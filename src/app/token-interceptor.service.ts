import { HttpInterceptor,HttpHandler,HttpRequest, HttpEvent} from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class TokenInterceptorService implements HttpInterceptor {

  constructor(private injector:Injector) { }
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>
  { let authService = this.injector.get(AuthService)
    let tokenizeRequest = req.clone({
      headers:
      req.headers.set('Authorization', `Bearer ${authService.getToken()}`)
    });
    return next.handle(tokenizeRequest);
  }
}
