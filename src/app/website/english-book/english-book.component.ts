
import { CategoryService } from './../../services/category.service';
import { OwlOptions } from 'ngx-owl-carousel-o';

import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-english-book',
  templateUrl: './english-book.component.html',
  styleUrls: ['./english-book.component.css']
})
export class EnglishBookComponent implements OnInit {
  public categories;
  public coming_soon;
  public new_releases ;

  modalBook : any;
  content:any;
  load = false;

  constructor(
    private cartService : CartService,
    private modalService: NgbModal,
    private category: CategoryService,
    private metaService: Meta
  ) { }

  ngOnInit(): void {
    this.getCategoryData();
    this.addSeoTag();
  }


  getCategoryData()
  {
    this.category.getCategory().subscribe(
      (response:any)=>{
        this.categories    = response.category;
        this.coming_soon   = response.comingSoon;
        this.new_releases  = response.newReleases;
        console.log(this.categories)
      },
      (error)=> console.log(error)
    )
  }


  customOptions_eng: OwlOptions = {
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
      480: {
        items: 5
      },
      1140: {
        items: 5
      }
    }, 
    nav: true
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
    this.metaService.updateTag({name: 'description', content: 'Purchase Imported All categories English book in bookandread.com'});
  }
}
