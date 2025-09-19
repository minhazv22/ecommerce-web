import { Component, OnInit } from '@angular/core';
import { ActivatedRoute,Event, NavigationStart, NavigationEnd, NavigationError, Router, ParamMap } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CartService } from 'src/app/services/cart.service';
import { HomeService } from 'src/app/services/home.service';

@Component({
  selector: 'app-filter-author',
  templateUrl: './filter-author.component.html',
  styleUrls: ['./filter-author.component.css']
})
export class FilterAuthorComponent implements OnInit {

  public authors:any ;
  public books:any ;
  public author:any;
  public page: number=1;
  itemsPerPage = 5;
  totalItems:number;
  public paginateFrom:number;
  public paginateTo:number;
  modalBook : any;
  content:any;
  public uuid: string;
  load = false;
 constructor(
   private cartService : CartService,
   private modalService: NgbModal,
   private homeService:HomeService,
   protected activeRoute: ActivatedRoute,
   protected router: Router
 ) { 
  this.router.events.subscribe((event: Event) => {
       if (event instanceof NavigationEnd) {
      this.getAuthorBook()
      window.scrollTo(0, 0)
    }
});
 }

 ngOnInit(): void { 
   this.getAuthorBook();
   this.getAllAuthors()
 }

 getAuthorBook(page:number=1)
 {
  let uuid: string;
  this.activeRoute.paramMap.subscribe((params: ParamMap) => {
    uuid = params.get('uuid');
  })
   this.homeService.getFilterAuthors(uuid,page).subscribe(
     (response:any)=>{
       this.books   = response.books;
       this.totalItems   = response.books.total
       this.paginateFrom = response.books.from
       this.paginateTo   = response.books.to;
       this.author   = response.author;
     },
     (error)=> console.log(error)
   )
 }
 getAllAuthors()
 {
   this.homeService.getAuthors().subscribe(
     (response:any)=>{
       this.authors   = response.authors;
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
