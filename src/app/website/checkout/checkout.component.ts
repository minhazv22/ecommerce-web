import { Router } from '@angular/router';
import { CommonService } from './../../services/common.service';
import { AuthService } from 'src/app/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CartService } from 'src/app/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { ConfigService } from 'src/app/services/config.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  // public loginFormShow      = true;
  public loginFormShow = false;
  public button1Show = false;
  public button2Show = true;
  public button3Show = false;
  public billingFormShow = false;
  public shippingFormShow = true;
  public billingNewForm = false;
  public flag = false;
  public data;
  public shippingAndPayment = false;
  public orderUrl;
  public clicked = false;
  public loginButtonShow=true;

  public customer;

  loginForm = this.fb.group({
    email: [''],
    password: ['']
  });
  public shippingAndBillingForm = this.fb.group({
    shippingName: ['', Validators.required],
    shippingEmail: ['', Validators.required],
    shippingPhone1: ['', Validators.required],
    shippingAddress: ['', Validators.required],
    shippingCity: null,
    shippingSubdistrict: [''],
    billingName: [''],
    billingPhone1: [''],
    billingPhone2: [''],
    billingAddress: [''],
    billingCity: [''],
    billingSubdistrict: [''],
  });

  constructor(
    public _cartService      : CartService,
    protected fb             : FormBuilder,
    protected _authService   : AuthService,
    protected toaster        : ToastrService,
    protected _commonService : CommonService,
    protected _configService : ConfigService,
    protected router         : Router,
    protected orderservice   :OrderService
  ) { }

  ngOnInit(): void {
    if (this._configService.user != null) this.updateFormValue(this._configService.user)
    this._cartService.grandTotal(this._cartService.cartItem);
    this._cartService.TotalDiscount(this._cartService.cartItem);
  }

  onSubmit1() {
        this._authService.customerLogin(this.loginForm.value)
       .subscribe(
         (res:any)=>{
           if(res.success===true){
             this.toaster.success('User login success')
            this.updateFormValue(res.customer,res.customerToken);
             this.button2Show=true;
            // this.loginButtonShow=false;
            
           }
         },
         error=>{
           if(error.status=422){
             let errors = error.error.errors
              for(let error in errors){
                this.toaster.warning(errors[error][0])
              }
             }
             else{
               this.toaster.warning('Opps! Unable to login')
             }
         }
       ) 
  }
  updateFormValue(customer, token = null) {
    this.loginFormShow = false;
    this.billingFormShow = false;
    this.shippingFormShow = false;
    this.flag = true;
    this.loginButtonShow = false;

    this.customer = customer;

    if (token) {
      localStorage.setItem('customerToken', token);
       this._configService.user = customer
    }
    if ((customer?.shipping_name == null || customer?.shipping_name == '') && (customer?.shipping_phone1 == null || customer.shipping_phone1 == '') && (customer.shipping_address == null || customer.shipping_address == '')) {
      this.shippingFormShow = true;
      this.flag = false;
    }
    else {
      this.shippingFormShow = false;
      this.flag = true;
    }
    this.shippingAndBillingForm.patchValue({
      shippingName: this.customer.shipping_name ?? [''],
      shippingEmail: this.customer.email ?? [''],
      shippingPhone1: this.customer.shipping_phone1 ?? [''],
      shippingAddress: this.customer.shipping_address ?? [''],
      shippingCity: this.customer.shipping_city ?? null,
      shippingSubdistrict: this.customer.shipping_subdistrict ?? [''],
    });
  }
  addressStep() {

  }
  shippingStep() {
    this.button3Show = true;
    this.button2Show = false;
    this.shippingFormShow = false;
    this.shippingAndPayment = true;
    this.flag = false;
  }
  paymentStep() {
    this.data = {
      customerAddress   : this.shippingAndBillingForm.value,
      cart              : this._cartService.cartItem
    }
    if (this._configService.user != null) {
      this.orderUrl = this._commonService.createOrder(this.data)
    }
    else {
      this.orderUrl = this._commonService.createOrderGuest(this.data)
    }
    this.orderUrl.subscribe(
      (res: any) => {
        if (res.success === true) {
          localStorage.removeItem('cart');
          this._cartService.updateCartItem()
          this._cartService.cart = [];
          this.toaster.success('Order completed Successfully')
          if (this._configService.user != null) {
            this.router.navigate(['/customer/account/order'])
          }
          else {
              this.orderservice.orderNo =  res.order.order_no
              this.router.navigate(['track-order'])
          }
        } else {
          this.toaster.warning('Opps! Check Input field first')
        }
      },
      error => {
        if (error.status = 422) {
          let errors = error.error.errors
          for (let error in errors) {
            this.toaster.warning(errors[error][0])
          }
        }
        else {
          this.toaster.warning('Opps! Unable to placed order')
        }
      }
    )
  }
  updateShipping() {
    this.shippingFormShow = true;
    this.shippingAndBillingForm.patchValue({
      shippingName: this.customer.shipping_name ?? [''],
      shippingEmail: this.customer.email ?? [''],
      shippingPhone1: this.customer.shipping_phone1 ?? [''],
      shippingAddress: this.customer.shipping_address ?? [''],
      shippingCity: this.customer.shipping_city ?? null,
      shipppingSubdistrict: this.customer.shipping_subdistrict ?? [''],
    });
    this.button2Show = true;
    this.button1Show = false;
  }
}
