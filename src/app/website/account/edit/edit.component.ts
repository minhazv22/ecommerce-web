import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ConfigService } from 'src/app/services/config.service';
import { Route } from '@angular/compiler/src/core';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {
  public inputName;
  public inputPhone;
  public profileUpdate = this.fb.group({
    name                    : ['', Validators.required],
    phone                   : ['', Validators.required],
    oldPassword             : [''],
    newPassword             : [''],
    confirmPassword         : [''],
  })
  constructor(
    public _configService: ConfigService,
    public fb: FormBuilder,
    public _authService: AuthService,
    public toastr: ToastrService,
    public router: Router
  ) { }
  public displayProerty: string = 'none';
  ngOnInit(): void {
    this.fromPatch();
  }
  hideShow() {
    this.displayProerty = this.displayProerty == 'none' ? 'block' : 'none';
    if (this.displayProerty == 'block') {
      this.profileUpdate = this.fb.group({
        name                : [this.profileUpdate.get('name').value, Validators.required],
        phone               : [this.profileUpdate.get('phone').value, Validators.required],
        oldPassword         : [''],
        newPassword         : ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword     : ['', Validators.required],
      })
    }
    else {
      console.log(this.profileUpdate.get('name').value)
      this.profileUpdate = this.fb.group({
        name                : [this.profileUpdate.get('name').value, Validators.required],
        phone               : [this.profileUpdate.get('phone').value, Validators.required],
        oldPassword         : [''],
        newPassword         : [''],
        confirmPassword     : [''],
      })
    }
  }
  protected fromPatch() {
    this.profileUpdate.setValue({
      name                  : this._configService.user.name,
      phone                 : this._configService.user.phone,
      oldPassword           : '',
      newPassword           : '',
      confirmPassword       : ''
    })
  }
  onSubmit() {
    this._authService.updateCustomerInformation(this.profileUpdate.value).subscribe(
      (response: any) => {
        if (response.success === true) {
          this.toastr.success('User information updated successfully.')
          this._configService.loginUser()
          this.router.navigate(['/customer/account'])
        }
        else {
          this.toastr.error('something went wrong.')
        }
      },
      (error) => {
        this.toastr.error('your password is incorrect.')
      }
    )
  }
  passwordMatching() {
    if (this.profileUpdate.value.newPassword == this.profileUpdate.value.confirmPassword) {
      this.profileUpdate.get('confirmPassword').setErrors(null);
    }
    else {
      this.profileUpdate.get('confirmPassword').setErrors({ 'mismatch': true });
    }
  }
}
