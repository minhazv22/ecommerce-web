import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ConfigService } from 'src/app/services/config.service';
import { SocialAuthService } from "angularx-social-login";
import { FacebookLoginProvider, GoogleLoginProvider } from "angularx-social-login";
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-customer-auth',
  templateUrl: './customer-auth.component.html',
  styleUrls: ['./customer-auth.component.css']
})
export class CustomerAuthComponent implements OnInit {
  user: any;
  isShow:boolean=true;
  constructor(
    protected fb             : FormBuilder,
    protected _authService   : AuthService,
    private toastr           : ToastrService,
    private router           : Router,
    protected _configService : ConfigService,
    private authService      : SocialAuthService
  ) { }

  ngOnInit(): void {
  }
  
  public resetForm = this.fb.group({
    email    : ['', Validators.required],
    url      : [window.location.origin]   
  });
    
  public loginForm = this.fb.group({
    email    : ['', Validators.required],
    password : ['', Validators.required],
  });

  onSubmit()
  {
    this._authService.customerLogin(this.loginForm.value).subscribe(
      (response)=>{
        if(response.success){
           localStorage.setItem('customerToken', response.customerToken);
           this._configService.loginUser()
           this.router.navigate(['/customer/account'])  
        }
      },
      (error)=>{
        this.toastr.error('creadintial does not match')
      }
    )
   
  }
  resetPassword(){
    this._authService.reset(this.resetForm.value).subscribe(
      (response)=>{
        if(response.success){
          console.log(response);
        }
      },
      (error)=>{
        this.toastr.error('creadintial does not match')
      }
    )
  }
 async signInWithGoogle() {
  console.log(1)
   await this.authService.signIn(GoogleLoginProvider.PROVIDER_ID);
   await this.authService.authState.subscribe((user) => {    
      console.log(user)
      this.user = user;
      this.loginUser();
    });
  }

 async signInWithFacebook() {
   
  await this.authService.signIn(FacebookLoginProvider.PROVIDER_ID);
      this.authService.authState.subscribe((user) => {
        this.user = user;  
        this.loginUser();
      });
  }


async  loginUser()
  {
    await  this._authService.socialLogin({email:this.user.email,name:this.user.name}).subscribe(
        (response=>{
          if(response.success){
            localStorage.setItem('customerToken', response.customerToken);
            this._configService.loginUser()
            this.router.navigate(['/customer/account'])
        }
        })
      )
  }
  signInWithFB(): void {
    this.authService.signIn(FacebookLoginProvider.PROVIDER_ID);
  }

  signOut(): void {
    this.authService.signOut();
  }
}
