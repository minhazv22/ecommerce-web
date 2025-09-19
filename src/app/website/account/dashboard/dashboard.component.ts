import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  public shippingData = false;
  constructor(
    public _configService : ConfigService,
    public route          : Router
  ) { }

  ngOnInit(): void {
    this._configService.getuser()
    if(this._configService.user.shipping_name!=""){
      this.shippingData=true;
    }
  }

}
