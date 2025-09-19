import { Component, OnInit } from '@angular/core';
import { CategoryService } from './../../services/category.service';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-banner-books',
  templateUrl: './banner-books.component.html',
  styleUrls: ['./banner-books.component.css']
})
export class BannerBooksComponent implements OnInit {

   public bannerBooks ;
   public books ;
   public title:string;
   public page: number=1;
   itemsPerPage = 5;
   totalItems:number;
   public paginateFrom:number;
   public paginateTo:number;
   public categories;

   modalBook : any;
   content:any;
   public slug: string;
   public bannertype: string;
   load = false;
  constructor(
    public _commonService    : CommonService,
    private cartService      : CartService,
    private modalService     : NgbModal,
    private category         :CategoryService,
    protected activeRoute    : ActivatedRoute,
  ) {  this.activeRoute.paramMap.subscribe((params: ParamMap) => {
    this.slug       = params.get('slug');
    this.bannertype = params.get('bannertype');
  })}

  ngOnInit(): void {
    this.getbannerBookData(this.page);
  }

  getbannerBookData(page:number=1)
  {
    this.category.getBannerBook(this.bannertype,this.slug,page).subscribe(
      (response:any)=>{
        this.books = response.books;
        this.totalItems   = response.books.total
        this.paginateFrom = response.books.from
        this.paginateTo   = response.books.to;
        this.title        = response.title;
      },
      (error)=> console.log(error)
    )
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

}
