

import { Router } from '@angular/router';
import { AuthService } from './../../../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ConfigService } from 'src/app/services/config.service';




@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css']
})
export class AddressComponent implements OnInit {

  public customer;
  public shippingAndBillingForm = this.fb.group({
    shippingName            :['', Validators.required],
    shippingPhone1          :['', Validators.required],
    shippingAddress         :['', Validators.required], 
    shippingCity            :null, 
    shippingSubdistrict     :[''],

  });
  constructor(
    protected fb            : FormBuilder,
    protected _configService: ConfigService,
    protected _authService  : AuthService,
    protected toastr        : ToastrService,
    protected router        : Router ,
  ) { }

  ngOnInit(): void {
    this.customer = this._configService.user;
    this.shippingAndBillingForm.patchValue({
      shippingName            : this.customer.shipping_name ?? [''],
      shippingPhone1          : this.customer.shipping_phone1 ?? [''],
      shippingAddress         : this.customer.shipping_address ?? null,
      shippingCity            : this.customer.shipping_city ?? null,
      shippingSubdistrict     : this.customer.shipping_subdistrict ?? [''],

    });
  }

  onSubmit(){
    this._authService.updateCustomer(this.shippingAndBillingForm.value).subscribe(
      (response:any)=>{
        if(response.success===true){
           this.toastr.success('Shipping information updated successfully.')
           this._configService.loginUser()
           this.router.navigate(['/customer/account'])
        }
        else{
          this.toastr.error('something went wrong')
        }
      },
      (error)=>{
        this.toastr.error('something went wrong')
      }
    )
  }

}
