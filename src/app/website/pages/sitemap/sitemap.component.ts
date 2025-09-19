import { Component, OnInit } from '@angular/core';
import { HomeService } from 'src/app/services/home.service';

@Component({
  selector: 'app-sitemap',
  templateUrl: './sitemap.component.html',
  styleUrls: ['./sitemap.component.css']
})
export class SitemapComponent implements OnInit {

  public categories;
  public gifts;
  public magazines;
  constructor(
    public _homeService     : HomeService 
  ) { }

  async ngOnInit(){
    await this._homeService.getCategory().subscribe(
      (response)=>{
        this.categories = response.categories;
        this.gifts = response.gifts;
        this.magazines = response.magazines;
        console.log(this.categories)
      }
    )
  }

}
