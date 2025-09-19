import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { SocialAuthService } from 'angularx-social-login';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  email:any
  token:any
  constructor(
    protected fb             : FormBuilder,
    protected _authService   : AuthService,
    private toastr           : ToastrService,
    private router           : Router,
    private activeRoute      : ActivatedRoute,
    private _configService   : ConfigService
  ) { }

  ngOnInit(): void {
    this.activeRoute.paramMap.subscribe((params: ParamMap) => {
      this.email = params.get('email');
      this.token = params.get('token');
    })
  }

    
  public resetForm = this.fb.group({
    password : ['', Validators.required],
    re_password : ['', Validators.required],
  });
 
  resetPassword(){
    this._authService.update(this.resetForm.value,this.email, this.token).subscribe(
      (response)=>{
        if(response.success){
          localStorage.setItem('customerToken', response.customerToken);
          this._configService.loginUser()
          this.router.navigate(['/customer/account'])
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
}
