import { CategoryService } from 'src/app/services/category.service';
import { Component, OnInit,Output } from '@angular/core';
import { HeaderComponent } from '../components/header/header.component';
import { CartService } from '../services/cart.service';
import { CommonService } from '../services/common.service';
@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.css'],
})
export class PagesComponent implements OnInit {
  showRightbarCart:boolean = false ;
  public opened =true;
  public categories;
  public menuitems=true;
  arrowchange=false;
  constructor(
    public _commonService : CommonService,
    public cartService    : CartService,
    private category:CategoryService,
  ) { }

  ngOnInit(): void {
    this.getCategoryData()
  }



  getCategoryData()
  {
    this.category.getCategory().subscribe(
      (response:any)=>{
        this.categories    = response.category;
      },
      (error)=> console.log(error)
    )
  }

  // nav mobile arroe change function
  menuitems_change(){
    if (this.menuitems==true) {
      this.menuitems=false;
      this.arrowchange=true;
    }
    else{
      this.menuitems=true;
      this.arrowchange=false;
    }
  }
}
