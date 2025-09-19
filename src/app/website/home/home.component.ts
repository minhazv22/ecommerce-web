import { Component, OnInit,ViewEncapsulation  } from '@angular/core';
import { HomeService } from 'src/app/services/home.service';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { CommonService } from 'src/app/services/common.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'web-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {
  load = false;
  bookHighlight  : any;
  types:any={};
  comingSoon:any;
  highlights:any;
  typeKeyLenght:number = 0;
  newReleases:any
  content:any;
  bestSells:any;
  categoriesWiseBook:any;
  cart = JSON.parse(localStorage.getItem('cart'))??[];
  modalBook : any;

  public bestSellSlug = 'self-help';
  public slugName = 'self-help';
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
     responsive: {
      0: {
        items: 1
      },
      275: {
        items: 3
      },
      400: {
        items: 4.5
      },
      1140: {
        items: 6
      }
    }, 
    nav: true
  }
  customOptionsCategory: OwlOptions={
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0:{
        items: 1
      },
      275:{
        items: 3
      },
      400:{
        items: 4.5
      },
      768:{
        items: 5
      }
    }

  }

  customOptions2: OwlOptions={
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0:{
        items: 1
      },
      275:{
        items: 3
      },
      768:{
        items: 5
      }
    }
  }
  customOptions3: OwlOptions={
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0:{
        items: 1
      },
      275:{
        items: 1.5
      },
      400:{
        items: 2.5
      },
      768:{
        items: 6
      }
    }
  }

  constructor(
    protected homeService : HomeService,
    private cartService : CartService,
    private modalService: NgbModal,
    public _commonService: CommonService,
    private titleService: Title, 
    private metaService: Meta
  ) { }

  ngOnInit(): void {
    
    this.getHomepageData()
    this.getBestSells()
    this.addSeoTag()
  }
  
  getHomepageData()
  {
    this.homeService.getHomePageData().subscribe(
      (response:any)=>{
        this.typeKeyLenght      = Object.keys(response.types).length;
        this.types              = response.types;
        this.bookHighlight      = response.bookHighlight;
        this.comingSoon         = response.comingSoon;
        this.highlights         = response.highlights;
        this.newReleases        = response.newReleases;
        this.getHomepageCategoryData()
      },
      (error)=>{
        
      }
    )
  }

  getHomepageCategoryData()
  {
    this.homeService.getHomePageCategoryData().subscribe(
      (response:any)=>{
        this.categoriesWiseBook = response.categoriesWiseBook;
      },
      (error)=>{
        
      }
    )
  } 
  getBestSells()
  {
    this.homeService.getBestSelles().subscribe(
      (response:any)=>{
        this.bestSells = response.books;
      },
      (error)=>{
        
      }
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

  addSeoTag()
  {
    this.metaService.updateTag({name:'title', content:'Online Book Store in Bangladesh | bookandread.com | bookandread.com'});
    // this.metaService.updateTag({name: 'seo_permalink', content:'' });
    this.metaService.updateTag({name: 'description', content: 'Bookandread.com is a complete online bookstore in Bangladesh. You will find all types of original international books, as well as your favorite authors'});
    this.metaService.updateTag({name: 'keywords', content: 'Bookandread.com, Book and read, Bookandread, Readandbook, Read book, Book&read, Original book, Original imported book, English original book, Online book shop, Online book store, Books online, English book online, Book shop, Bookshop, Book website, Imported book, Bookstore, Bangladesh online book shop, Fiction book, Non fiction book, Religious book, International English book, International original book'})
  }
}
