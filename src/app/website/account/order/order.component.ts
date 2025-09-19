import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  public order;
  public res_order;
  public show_items=false;

  public order_status = [
    {value:'0', name:'Pending'},
    {value:'1',name:'Confirmed'},
    {value:'2', name:'Shipping'},
    {value:'3',name:'Complete'},
    {value:'4', name:'Canceled'}
  ]
  constructor(
    protected orderService : OrderService,
    private cartService : CartService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
    this.getOrderData()
    window.scrollTo(0, 0)
  }

  getOrderData()
  {
    this.orderService.orderItem().subscribe(
      (response:any)=>{
        this.order   = response.order;
      },
      (error)=> console.log(error)
    )
  }
  dropDown(order_no){
    if(this.show_items == false){
      this.show_items=order_no;
    }
    else{
      this.show_items=false;
   }
  }
  function_res_order(){
    this.res_order=null;
    window.scrollTo(0, 0)
  }


}
