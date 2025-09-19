import { Component, OnInit, Input,Output, EventEmitter  } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { HomeService } from 'src/app/services/home.service';
import {FormBuilder, FormControl,FormGroup} from '@angular/forms';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
@Component({
  selector: 'web-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  public categories: Object= {};
  public menuget=true;
  public gifts: Object= {};
  public magazines: Object= {};
  public authors:any[]=[];
  public books:any[]=[];
  public searchForm:FormGroup= this.fb.group({
       'searchValue' : ['']
  });
  public searchString:string;
  myControl = new FormControl();
    filteredOptions: Observable<string[]>;
  cartItem:any;
    constructor(
      public _commonService: CommonService,
      protected homeService: HomeService,
      public cartService: CartService,
      protected router :Router,
      protected fb :FormBuilder
    ) {
    
    }

    async ngOnInit() {
    await this.homeService.getCategory().subscribe(
        (response)=>{
          this.categories = response.categories;
          this.gifts = response.gifts;
          this.magazines = response.magazines;
        }
      )
      this.cartService.grandTotal(this.cartService.cartItem);
    }
    private _filter(value: string): string[] {
      const filterValue = value.toLowerCase();
      return this.books.filter(option => option.toLowerCase().includes(filterValue));
    }
   
    IncDecQty(index, value){
      if(value=='inc'){
        this.cartService.incQty(index);
      }
      else{
        this.cartService.decQty(index);
      }
      this.cartService.grandTotal(this.cartService.cartItem);

    }
    removeItem(index:number){
      this.cartService.removeCartItem(index);
    }

    onChangeEvent(index,event){
      if(event.target.value >= 1){
        this.cartService.changeQuantity(index,event.target.value);
      }
    }
    inputBox(e){    
      this.searchString = e.target.value;
     //user enetered data
      this.homeService.getFilters(this.searchString).subscribe(
      (response:any)=>{
          this.books = response.books.data
          this.authors = response.authors.data 
      }
    )   
  }
  changehover(){
    this.menuget=false;
  }
  hoveractive(){
    this.menuget=true;
  }
  getFiltersData(slug:string,name:string,type:string,isbnNumber = null)
  {
    this.searchForm.patchValue({
    'searchValue': name
    });
  (type=='book')?this.router.navigate([`${slug}/${isbnNumber}/details`]):this.router.navigate([`author/${slug}/books`])
  }
  searchBookAuthor(){
    let data = this.searchForm.value['searchValue'];
    this.router.navigate(['advance/filter/'+data]);
  }
}
