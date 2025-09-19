import { Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Injectable({
  providedIn: 'root'
})
export class CartService {
   cart     = this.getcartItem();
   cartItem:string[] = this.getcartItem();
   cartLength:number = this.getcartItem().length;
   public gTotal;
   public Total_discount;
  constructor() { }

  seCarttProduct(product:any, qty=1){
    let uuid = product.uuid;
    let productItem  ={
       uuid          : product.uuid,
       name          : product.name,
       price         : product.sell_price,
       discount      : product.discount,
       discount_type : product.discount_type,
       quantity      : qty,
       image         : product.image_path,
       isbn_number   : product.isbn_number,
       slug          : product.slug,
       author        : product.name 

    }
    let countLength = this.cart.length
     if(countLength!=0)
     {
       let productExists = false
       this.cart.forEach((element:any,index) => {
         
         if(element.uuid===product.uuid){
           if(qty==1){
            this.cart[index].quantity++;
            productExists = true
           }
           else{
            this.cart[index].quantity = Number(this.cart[index].quantity)+Number(qty);
            productExists = true
           }              
         }
         
         else if(countLength===index+1 && productExists==false){
           this.cart.push(productItem)
          }
       });
     }else{
       this.cart.push(productItem)
     }
    localStorage.setItem('cart' ,JSON.stringify(this.cart));
    this.cartItem    = this.getcartItem();
    this.cartLength  = this.getcartItem().length;
  }
  getcartItem(){
    return JSON.parse(localStorage.getItem('cart'))??[];
  }

  removeCartItem(index:number)
  {
    this.cart.splice(index, 1);
    localStorage.setItem('cart' ,JSON.stringify(this.cart));
    this.cartItem    = this.getcartItem();
    this.cartLength  = this.getcartItem().length;
  }

  incQty(index){
    this.cart[index].quantity++;
    localStorage.setItem('cart' ,JSON.stringify(this.cart));
    this.updateCartItem()
  }
  decQty(index){
    if( this.cart[index].quantity==1) return;
    this.cart[index].quantity--;
    localStorage.setItem('cart' ,JSON.stringify(this.cart));
    this.updateCartItem()
  }
  updateCartItem()
  {
    this.cartItem    = this.getcartItem();
    this.cartLength  = this.getcartItem().length;
    
  }
   grandTotal(cartItem) {
    this.gTotal=0;
    cartItem.forEach(element => {
      if(element.discount_type=='flat'){
        this.gTotal=this.gTotal + ((element.price-element.discount) * element.quantity);
      }
      else{
        this.gTotal=this.gTotal + ((element.price-(element.price*(element.discount/100))) * element.quantity);
      }
    });
  }

  TotalDiscount(cartItem) {
    this.Total_discount=0;
    cartItem.forEach(element => {
      if(element.discount_type=='flat'){
        this.Total_discount=this.Total_discount + ((element.discount) * element.quantity);
      }
      else{
        this.Total_discount=this.Total_discount + ((element.price*(element.discount/100)) * element.quantity);
      }
    });
  } 

  changeQuantity(index,event){
    this.cart[index].quantity=event;
    localStorage.setItem('cart' ,JSON.stringify(this.cart));
    this.updateCartItem()
  }
}
