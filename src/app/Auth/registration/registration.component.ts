import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { ConfigService } from 'src/app/services/config.service';
import { CheckoutComponent } from 'src/app/website/checkout/checkout.component';
import { CartService } from 'src/app/services/cart.service';
import { CommonService } from 'src/app/services/common.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  public routeParam;
  public matchPassword;
  constructor(
    protected fb :FormBuilder,
    protected _authService : AuthService,
    private toastr: ToastrService,
    private router : Router,
    protected _configService : ConfigService,
    protected route: ActivatedRoute,
    protected cartService : CartService,
    protected commonService : CommonService,
    protected orderservice :OrderService
  

  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.routeParam=params.flag;
    });
  }

  public registrationForm = this.fb.group({
    name    : ['', Validators.required],
    email    : ['', Validators.required],
    phone    : ['', Validators.required],
    password : ['', [Validators.required, Validators.minLength(6)]],
    confirm_password : ['', Validators.required],
  });


  onSubmit()
  {
    this._authService.customerRegistration(this.registrationForm.value).subscribe(
      (response:any)=>{
        if(response.success===true){
           localStorage.setItem('customerToken', response.customerToken);
           this._configService.user = response.customer
           if(this.routeParam=="cart"){
             let checkoutComponent = new CheckoutComponent(this.cartService,
              this.fb,
              this._authService,
              this.toastr,
              this.commonService,
              this._configService,
              this.router,
              this.orderservice);
            checkoutComponent.updateFormValue(response.customer, response.customerToken)
            this.router.navigate(['/mastercheckout'])
           }
           else{
            this.router.navigate(['/customer/account'])
           }
        }
        else{
          this.toastr.error('Something went wrong')
        }
      },
      (error)=>{
        if(error.status==422){
          let errors = error.error.errors
           for(let error in errors){
             this.toastr.warning(errors[error][0])
           }
          }
          else{
            this.toastr.warning('Something went wrong')
          }
      }
    )  
  }
  passwordMatching(){
    if(this.registrationForm.value.password==this.registrationForm.value.confirm_password){
      this.registrationForm.get('confirm_password').setErrors(null);
    }
    else{
      this.registrationForm.get('confirm_password').setErrors({'mismatch' : true});

    }
  }

}
