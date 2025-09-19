import { FormBuilder } from '@angular/forms';
import { OrderService } from 'src/app/services/order.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-order-tracking',
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.css']
})
export class OrderTrackingComponent implements OnInit {

  public orderData;
  public items;
  public bookPriceAfterDiscount;
  public orderInfoForm=false;
  public orderNotFound=false;
  public trackOrderForm = this.fb.group({
    'orderNo' : ['']
  });
  constructor(
    protected toaster             : ToastrService,
    protected router              : Router,
    protected _orderService       : OrderService,
    protected fb                  : FormBuilder,
    private metaService           : Meta,
  ) { }

  ngOnInit(): void {
    this.onSubmit();
    this.addSeoTag();
  }

  onSubmit(){
    
    this._orderService.trackOrderData(this.trackOrderForm.value.orderNo)
    .subscribe(
      (res:any)=>{
        
        if(res.success===true){
          this.orderData        = res.data;
          this.items            = res.data.order_item;
          this.orderInfoForm    = true;
          this.orderNotFound    = false;
          this._orderService.orderNo = '';

        }
        else{
          this.orderInfoForm    = false;
          this.orderNotFound    = true;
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
            this.toaster.warning('Your order doesn\'t exists')
          }
      }
    )
  }
  addSeoTag()
  {
    this.metaService.updateTag({name: 'description', content: 'Track your order by giving order Id'});
  }

}
