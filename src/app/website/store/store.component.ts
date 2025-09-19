import { environment } from './../../../environments/environment';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HomeService } from 'src/app/services/home.service';


@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css']
})

export class StoreComponent implements OnInit {
  protected baseUrl = environment.apiBaseUrl;
  public stores ;
  public page: number=1;
  public totalItems:number;
  public paginateFrom:number;
  public paginateTo:number;
  public blog;
  public storeDiv = true;
  constructor(
    private _homeService : HomeService,
    protected router : Router,
  ) { }

  ngOnInit(): void {
    this.getStores(this.page)
  }

  getStores(page:number=1)
  {
     this._homeService.getAllStore(page)
    .subscribe((response:any)=>{
     if(response.success){
      this.stores       = response.stores.data
      this.totalItems   = response.stores.total
      this.paginateFrom = response.stores.from
      this.paginateTo   = response.stores.to;
     }
    },error=>console.log('Opps! something went wrong'))
  }
}
