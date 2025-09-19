import { Component, OnInit } from '@angular/core';
import { HomeService } from 'src/app/services/home.service';
import { NgbCarouselConfig } from '@ng-bootstrap/ng-bootstrap';
import { OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'web-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css'],
  providers: [NgbCarouselConfig]
})
export class BannerComponent implements OnInit {
  public small_banner_1;
  public small_banner_2;
  public banners:any  = [];
  public images:string[] = [];
  public topCharts;
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      275: {
        items: 3
      },
     400: {
        items: 3
      },
      768: {
        items: 6
      },
      940: {
        items: 6
      }
    },
    nav: true
  }
  customOptionsTopChart: OwlOptions={
    dots: false,
    responsive: {
      0: {
        items: 1
      },
      275: {
        items: 2.5
      },
     400: {
        items: 4.5
      },
      768: {
        items: 6
      },
      940: {
        items: 6
      }
    },
    
  }

  constructor(
    protected homeService : HomeService,
    config: NgbCarouselConfig
  ) { 
    config.interval = 4000;
    config.wrap = true;
    config.keyboard = true;
    config.pauseOnHover = false;
    this.getBanner();
  }
  
  ngOnInit(): void {
   this.getSmallBanner()
  }
  getBanner()
  {
    
    this.homeService.getBanner().subscribe(
      (response)=>{
       this.banners = response.banners;
       this.topCharts=response.top_chart;
        this.images = this.banners.map(element=> element.image);
      },
      (error)=>{

      }
    )
  }
  getSmallBanner()
  {
    
    this.homeService.getSmallBanner().subscribe(
      (response:any)=>{
       this.small_banner_1 = response.banner_1;
       this.small_banner_2 = response.banner_2;
      },
      (error)=>{

      }
    )
  }

}
