import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit {

  constructor(
    protected authService    : AuthService,
    protected router         : Router,
    protected _configService : ConfigService 
  ) { }

  ngOnInit(): void {
    this._configService.allFunction();
  }
  logout(){
  this.authService.customerLogout().subscribe(
    (response)=>{
      localStorage.removeItem('customerToken');
      this._configService.user = null;
      this.router.navigate(['/']); 
    }
  )
  }
}
