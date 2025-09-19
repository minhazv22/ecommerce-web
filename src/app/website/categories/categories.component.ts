import { Meta } from '@angular/platform-browser';

import { Component, OnInit } from '@angular/core';

import { CategoryService } from './../../services/category.service';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';


@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
   public categoriesWiseBooks ;
   public books ;
   public page: number=1;
   itemsPerPage = 5;
   totalItems:number;
   public paginateFrom:number;
   public paginateTo:number;
   public categories;
   public sub_categories;



   modalBook : any;
   content:any;
   public slug: string;
   load = false;
  constructor(
    public _commonService    : CommonService,
    private cartService      : CartService,
    private modalService     : NgbModal,
    private category         :CategoryService,
    protected activeRoute    : ActivatedRoute,
    private metaService      : Meta
  ) { 
    this.activeRoute.paramMap.subscribe((params: ParamMap) => {
      this.slug = params.get('slug');
      this.getCategoryBookData(this.page);
    })
  }

  ngOnInit(): void { 
    this.getCategoryBookData(this.page);
  }


  getCategoryBookData(page:number=1)
  {
    this.category.getCategoryBook(this.slug,page).subscribe(
      (response:any)=>{
        this.categoriesWiseBooks   = response.categoryBook;
        this.books   = response.book;
        this.totalItems   = response.book.total
        this.paginateFrom = response.book.from
        this.paginateTo   = response.book.to;
        this.categories   = response.category;
        this.addSeoTag(this.categoriesWiseBooks);
      },
      (error)=> console.log(error)
    )
  }

  getSubCategoryBookData(uuid)
  {
    this.category.getSubCategoryBook(uuid).subscribe(
      (response:any)=>{
        this.categoriesWiseBooks    = response.sub_categoryBook;
        this.books   = response.book;
        this.sub_categories   = response.further_subcategory;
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

  addSeoTag(cat)
  {
    this.metaService.updateTag({name: 'title', content: cat.seo_title??cat.name});
    // this.metaService.updateTag( {name: 'seo_permalink', content: cat.permalink?? cat.permalink});
    this.metaService.updateTag( {name: 'description', content: cat.description?? cat.description });
    // this.metaService.updateTag( {name: 'keywords', content: cat.focus_keywords?? cat.focus_keywords});
  }
}
