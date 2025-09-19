import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { isTemplateExpression } from 'typescript';

@Component({
  selector: 'app-shoping-bag',
  templateUrl: './shoping-bag.component.html',
  styleUrls: ['./shoping-bag.component.css']
})
export class ShopingBagComponent implements OnInit {
  public cartItem;
  public price;
  public gTotal;
  public subTotal = 0;
  constructor(
    public _cartService: CartService
  ) { }

  ngOnInit(): void {
    this._cartService.grandTotal(this._cartService.cartItem);
    this._cartService.TotalDiscount(this._cartService.cartItem);
  }
  removeItem(index: number) {
    this._cartService.removeCartItem(index);
    this._cartService.grandTotal(this._cartService.cartItem);
    this._cartService.TotalDiscount(this._cartService.cartItem);
  }
  IncDecQty(index, value) {
    if (value == 'inc') {
      this._cartService.incQty(index);
    }
    else {
      this._cartService.decQty(index);
    }
    this._cartService.grandTotal(this._cartService.cartItem);
    this._cartService.TotalDiscount(this._cartService.cartItem);
  }

  onChangeEvent(index,event){
    if(event.target.value >= 1){ 
      this._cartService.changeQuantity(index,event.target.value);
    }
    this._cartService.grandTotal(this._cartService.cartItem);
    this._cartService.TotalDiscount(this._cartService.cartItem);
  }
}