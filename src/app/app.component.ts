import { NavigationEnd, Router } from '@angular/router';
import { Component,OnInit  } from '@angular/core';
import { filter } from 'rxjs/operators';

declare var gtag;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'web';
  constructor(router: Router) {
    const navEndEvents  = router.events.pipe(
      filter(event=>event instanceof NavigationEnd),
    );
    navEndEvents.subscribe((event: NavigationEnd)=>{
      gtag('config', 'G-VCWGK79P1Y', {
        'page_path': event.urlAfterRedirects
      });
    })
  }
  ngOnInit(){
   
  }
}
