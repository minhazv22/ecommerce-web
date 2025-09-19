import { ConfigService } from 'src/app/services/config.service';
import { WishlistService } from './../../services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CartService } from 'src/app/services/cart.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { CommonService } from 'src/app/services/common.service';
import { Router, Event, NavigationEnd} from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
@Component({
  selector: 'web-book-details',
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {

  public book: any;
  public books: any;
  public wish_list:any; 
  load = false;
  content: any;
  modalBook: any;
  public index;
  public quantity=1;
  public rating=0;
  isReadMore = true;
  public bookRatings;
  largepercent=true;
  smallpercent=false;

  public avgRating = 5;
  public reviewForm = this.fb.group({
    ratingNo : [''],
    title: [''],
    description: [''],
    status:['0']
  });

  constructor(
    protected http: HttpClient,
    protected activeRoute: ActivatedRoute,
    private cartService: CartService,
    private modalService: NgbModal,
    public fb: FormBuilder,
    public _commonService : CommonService,
    public toastr: ToastrService,
    private router: Router,
    public wishlistService:WishlistService,
    protected _configService : ConfigService,
    private titleService: Title, 
    private metaService: Meta
   
  ) {
    this.router.events.subscribe((event: Event) => {
      // if (event instanceof NavigationStart) {
      //    this.getBook()
      // }
  
      if (event instanceof NavigationEnd) {
        this.getBook()
      }
  
      // if (event instanceof NavigationError) {
      //     // Hide loading indicator
  
      //     // Present error to user
      //     console.log(event.error);
      // }
  }); 
  }

  ngOnInit() {
    this.getBook()
  }
  onSubmit(){

    if (this._configService.user!=null) {
      this.reviewForm.value.ratingNo=this.rating;
      this.reviewForm.value.book_id=this.book.uuid;
      this._commonService.createRating(this.reviewForm.value).subscribe(
        (response: any) => {
          if (response.success === true) {
            this.toastr.success('your review is received.')
            this.reviewForm = this.fb.group({
              ratingNo : [''],
              title: [''],
              description: [''],
              status:['0']
            });
            this.rating=0;
          }
          else {
            this.toastr.error('something went wrong.')
          }
        },
        (error) => {
          this.toastr.error('something went wrong.')
        }
      )
    }
    else{
      this.router.navigate(['login'])
    }
 
  }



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
      480: {
        items: 3
      },
      1140: {
        items: 6
      }
    }, 
    nav: true
  }


  getBook() {
    let slug: string;
    let isbnNumber;
    this.activeRoute.paramMap.subscribe((params: ParamMap) => {
      slug = params.get('slug');
      isbnNumber = params.get('isbn_number');
    })
   
    let header = new HttpHeaders({ "Authorization": "Bearer "+localStorage.getItem('customerToken')});
    const requestOptions = {  headers: header};
    this.http.get(`${environment.apiBaseUrl}/book/${slug}/${isbnNumber}`, requestOptions)
      .subscribe(
        (res: any) => {
          this.book = res.book;
          this.books = res.books;
          this.wish_list = res.wish_list_book;
          this.bookRatings      = res.ratings
          console.log(this.book)
         this.addSeoTag(this.book);
        }
      )
  }
  addProductToCart(product: any) {
    this.load = true;
    let modal: HTMLElement = document.getElementById('modalButton') as HTMLElement;
    modal.click();
    setTimeout(() => {
      this.load = false;
      this.cartService.seCarttProduct(product,this.quantity);
      this.openModal();
    }, 500)
  }

  showText() {
     this.isReadMore = !this.isReadMore
  }

  setmodalData(content) {
    this.content = content;
  }
  openModal() {
    this.modalService.open(this.content, { centered: true });
  }
  IncDecQty(value) {
      if (value=='inc'){
        this.quantity++;
      }
      else{
        if(this.quantity==1) return;
        this.quantity--;
      }
  }

  onChangeEvent(event:any){
    if(event.target.value >= 1){ 
      this.quantity=event.target.value;
    }
  }
 
  addWishList(uuid){
    if (this._configService.user!=null) {
      this.wishlistService.addWishListItem(uuid).subscribe(
        (response:any)=>{
          this.router.navigate(['customer/account/wishlist'])
        },
        (error)=> console.log(error)
      )
    }
    else{
      this.router.navigate(['login'])
    }
    
  }
  hangepercentage(){

  }
  addSeoTag(book)
  {
    this.metaService.updateTag({name: 'title', content: book.seo_title??book.name});
    this.metaService.updateTag({name: 'seo_permalink', content: book.permalink});
    this.metaService.updateTag({name: 'description', content: book.seo_description});
    this.metaService.updateTag({name: 'keywords', content: book.focus_keywords})
  }

}
