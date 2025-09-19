import { Component, OnInit } from '@angular/core';
import { CategoryService } from './../../services/category.service';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, ParamMap, Router, NavigationEnd,Event, NavigationStart, NavigationError } from '@angular/router';

@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.component.html',
  styleUrls: ['./coming-soon.component.css']
})
export class ComingSoonComponent implements OnInit {

  public books ;
  public slug:string;
  public title:string;
  public page: number=1;
  public totalItems:number;
  public paginateFrom:number;
  public paginateTo:number;
  public showAuthor:boolean = false;

  modalBook : any;
  content:any;
  public uuid: string;
  load = false;
  
  constructor(
    private cartService : CartService,
    private modalService: NgbModal,
    private category:CategoryService,
    protected activeRoute: ActivatedRoute,
    protected router : Router
  ) {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        
    }
      if (event instanceof NavigationEnd) {
       this.activeRoute.paramMap.subscribe((params: ParamMap) => {
         this.slug = params.get('filter-data');
         this.showAuthor = this.slug=== 'stationery';
         this.ComingSoon(1);
       })
      }
      if (event instanceof NavigationError) {
      }
   })
   }

  ngOnInit(): void {
  }

  ComingSoon(page:number=1)
  {
    this.category.getFilrterData(page,this.slug).subscribe(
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
