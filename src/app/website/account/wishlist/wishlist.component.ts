import { ConfigService } from 'src/app/services/config.service';
import { WishlistService } from './../../../services/wishlist.service';
import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router} from '@angular/router';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {
  public wish_list;
  modalBook : any;
   content:any;
   load = false;
  constructor(
    protected wish_listService : WishlistService,
    private cartService : CartService,
    private router: Router,
    private modalService: NgbModal,
    protected _configService : ConfigService,
  ) { }

  ngOnInit(): void {
    if (this._configService.user!=null) {
      this.getWishListData()
    }
    else{
      this.router.navigate(['login'])
    }

  }

  getWishListData()
  {
    this.wish_listService.wishListItem().subscribe(
      (response:any)=>{
        this.wish_list  = response.wishlist;
      },
      (error)=> console.log(error)
    )
  }
  removeWishlistItem(uuid){
    this.wish_listService.DeleteWishListItem(uuid).subscribe(
      (response:any)=>{   
        this.getWishListData()
      },
      (error)=> console.log(error)
    )
  }
  addProductToCart(product:any,uuid) {
    this.load = true;
    let modal: HTMLElement = document.getElementById('modalButton') as HTMLElement;
    modal.click();
     setTimeout(()=>{
      this.load = false;
      this.cartService.seCarttProduct(product);
      this.openModal();
      this.removeWishlistItem(uuid)
     },500)
  }
  setmodalData(content) {
      this.content = content;
  }
  openModal(){
      this.modalService.open(this.content, { centered: true });
  }

}
