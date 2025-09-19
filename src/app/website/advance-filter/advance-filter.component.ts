import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router,Event, ParamMap } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CartService } from 'src/app/services/cart.service';
import { CategoryService } from 'src/app/services/category.service';

@Component({
  selector: 'app-advance-filter',
  templateUrl: './advance-filter.component.html',
  styleUrls: ['./advance-filter.component.css']
})
export class AdvanceFilterComponent implements OnInit {
 public load = false;
 modalBook : any;
 slug:string
 content:any;
 public books ;
 public title:string;
 public page: number=1;
 public totalItems:number;
 public paginateFrom:number;
 public paginateTo:number;
  constructor(
    private modalService: NgbModal,
    protected cartService : CartService,
    protected router      : Router,
    protected activeRoute : ActivatedRoute,
    protected book        : CategoryService
  ) { 
    this.router.events.subscribe((event: Event) => {
   
      if (event instanceof NavigationEnd) {
       this.activeRoute.paramMap.subscribe((params: ParamMap) => {
         this.slug = params.get('data');
         this.getBook(1);
       })
      }
      
   })
}

  ngOnInit(): void {
  }
  addProductToCart(product:any) {
    this.load = true;
    let modal: HTMLElement = document.getElementById('modalButton') as HTMLElement;
    modal.click();
     setTimeout(()=>{
      this.load = false;
      this.cartService.seCarttProduct(product);
      this.openModal();
     },500)
  }
  setmodalData(content) {
      this.content = content;
  }
  openModal(){
      this.modalService.open(this.content, { centered: true });
  }
  getBook(page=1){
 this.book.getAdvanceFilterData(page,this.slug).subscribe(
  (response:any)=>{
    this.books      = response.books;
    this.totalItems   = response.books.total
    this.paginateFrom = response.books.from
    this.paginateTo   = response.books.to;
    this.title        = response.title;
  },
  (error)=> console.log(error)
)
}
}
