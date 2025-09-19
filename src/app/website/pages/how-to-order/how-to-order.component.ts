import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, ParamMap, NavigationEnd, Event } from '@angular/router';

@Component({
  selector: 'app-how-to-order',
  templateUrl: './how-to-order.component.html',
  styleUrls: ['./how-to-order.component.css']
})
export class HowToOrderComponent implements OnInit {
  public slugName:string;
  public orderSection=false;
  public paymentSection=false;
  public deliverySection=false;
  constructor(
    private router: Router,
    private activeRoute : ActivatedRoute
  ) {
    this.router.events.subscribe((event: Event) => {
       if (event instanceof NavigationEnd) {
        
        this.activeRoute.paramMap.subscribe((params: ParamMap) => {
          this.slugName = params.get('faq');
          this.orderSection = this.slugName==='how-to-order'
          this.paymentSection=this.slugName==='payment-method';
         this.deliverySection=this.slugName==='delivery-policy';
        })
    
       }
    })
  }

  ngOnInit(): void {
 
    if(this.slugName=="how-to-order"){
      this.slugName = "how-to-order";
     
    }
    if( this.slugName=="payment-method"){
      this.paymentSection = true;
      this.slugName = "payment-method";
    }
    if( this.slugName=="delivery-policy"){
      this.deliverySection = true;
      this.slugName = "delivery-policy";
    }
  }
}
