import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'app-store-blog',
  templateUrl: './store-blog.component.html',
  styleUrls: ['./store-blog.component.css']
})
export class StoreBlogComponent implements OnInit {

  public blog;
  public image;

  constructor(
    protected http: HttpClient,
    protected _configService : ConfigService,
    protected activeRoute: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.getStore();
  }

  getStore(){
    let uuid: string;
    this.activeRoute.paramMap.subscribe((params: ParamMap) => {
      uuid = params.get('uuid');
    })

    this.http.get(`${environment.apiBaseUrl}/blog/${uuid}`)
      .subscribe(
        (res: any) => {
          this.blog = res.store;
          this.image = `${environment.apiBaseUrl}${res.store.image}`
        }
      )
  }

}
