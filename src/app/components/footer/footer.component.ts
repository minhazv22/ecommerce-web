import { Component, OnInit } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';
import { FormBuilder,FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'web-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public firstul=true;
  public secondul=true;
  public thirdtul=true;

  public subscriberCreateForm = this.fb.group({
    email             : ['',Validators.required],
  });

  constructor(
    public _commonService : CommonService,
    protected fb : FormBuilder,
    protected router : Router,
    protected toaster : ToastrService,
    protected toastr        : ToastrService,
  ) { }

  ngOnInit(): void {
  }


  onSubmit(){
    this._commonService.createSubscriber(this.subscriberCreateForm .value).subscribe(
      (response:any)=>{
        if(response.success===true){
          this.subscriberCreateForm .reset()
           this.toastr.success('Subscribed successfully.')
          //this._commonService.scrollTop('top')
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











  functionul(number){
    if(number==1){
      this.firstul==true ? this.firstul=false : this.firstul=true;
    }
    if(number==2){
      this.secondul==true ? this.secondul=false : this.secondul=true;
    }
    if(number==3){
      this.thirdtul==true ? this.thirdtul=false : this.thirdtul=true;
    }
  }
}
