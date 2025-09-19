import { FacebookLoginProvider } from 'angularx-social-login';
import { HowToOrderComponent } from './website/pages/how-to-order/how-to-order.component';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, APP_INITIALIZER } from '@angular/core';
import {NgxPaginationModule} from 'ngx-pagination';
import { AppComponent } from './app.component';
import { FooterComponent } from './components/footer/footer.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { HeaderComponent } from './components/header/header.component';
import {AppRoutingModule, routingComponents  } from './app.routing'
import { RouterModule } from '@angular/router';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BannerComponent } from './components/banner/banner.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { CustomerAuthComponent } from './Auth/customer-auth/customer-auth.component';
import { PagesComponent } from './pages/pages.component';  
import { AccountComponent } from './website/account/account.component';
import { EditComponent } from './website/account/edit/edit.component';
import { OrderComponent } from './website/account/order/order.component';
import { WishlistComponent } from './website/account/wishlist/wishlist.component';
import { ReviewComponent } from './website/account/review/review.component';
import { RewardComponent } from './website/account/reward/reward.component';
import { TrackorderComponent } from './website/account/trackorder/trackorder.component';
import { ShopingBagComponent } from './website/shoping-bag/shoping-bag.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgxLoadingXModule, NgxLoadingXConfig, POSITION, SPINNER } from 'ngx-loading-x';
import { RegistrationComponent } from './Auth/registration/registration.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { ErrorComponent } from './website/error/error.component';
import { CheckoutComponent } from './website/checkout/checkout.component';
import { ConfigService } from './services/config.service';
import { TokenInterceptorService } from './token-interceptor.service';
import { OrderTrackingComponent } from './website/pages/order-tracking/order-tracking.component';
import { ContactUsComponent } from './website/pages/contact-us/contact-us.component';
import { AgmCoreModule } from '@agm/core';
import { AddressComponent } from './website/account/address/address.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { EnglishBookComponent } from './website/english-book/english-book.component';
import { CategoriesComponent } from './website/categories/categories.component';
import { FilterAuthorComponent } from './website/filter-author/filter-author.component';
import { RefundPolicyComponent } from './website/pages/refund-policy/refund-policy.component';
import { PrivacyPolicyComponent } from './website/pages/privacy-policy/privacy-policy.component';
import { SidebarModule } from 'ng-sidebar';
import { ComingSoonComponent } from './website/coming-soon/coming-soon.component';
import { DashboardComponent } from './website/account/dashboard/dashboard.component';
import { SocialLoginModule, SocialAuthServiceConfig } from 'angularx-social-login';
import {
  GoogleLoginProvider,
} from 'angularx-social-login';
import { AdvanceFilterComponent } from './website/advance-filter/advance-filter.component';
import { BannerBooksComponent } from './website/banner-books/banner-books.component';
import { ResetPasswordComponent } from './Auth/reset-password/reset-password.component';
import { StoreComponent } from './website/store/store.component';
import { StoreBlogComponent } from './website/store-blog/store-blog.component';
import { SitemapComponent } from './website/pages/sitemap/sitemap.component';

const ConfigFactory= (config:ConfigService)=>{
  return ()=>{
    return config.allFunction();
  }
}
const ngxLoadingXConfig: NgxLoadingXConfig = {
  show: false,
  bgBlur: 5,
  bgOpacity: 5,
  bgLogoUrl: '',
  bgLogoUrlPosition: POSITION.topLeft,
  bgLogoUrlSize: 100,
  spinnerType: SPINNER.wanderingCubes,
  spinnerSize: 90,
  spinnerColor: '#088C5B',
  spinnerPosition: POSITION.centerCenter,
}
 
@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    TopBarComponent,
    HeaderComponent,
    BannerComponent,
    routingComponents,
    CustomerAuthComponent,
    PagesComponent,
    AccountComponent,
    EditComponent,
    OrderComponent,
    WishlistComponent,
    ReviewComponent,
    RewardComponent,
    TrackorderComponent,
    ShopingBagComponent,
    RegistrationComponent,
    ErrorComponent,
    CheckoutComponent,
    HowToOrderComponent,
    OrderTrackingComponent,
    ContactUsComponent,
    AddressComponent,
    EnglishBookComponent,
    CategoriesComponent,
    FilterAuthorComponent,
    RefundPolicyComponent,
    PrivacyPolicyComponent,
    ComingSoonComponent,
    DashboardComponent,
    AdvanceFilterComponent,
    BannerBooksComponent,
    ResetPasswordComponent,
    StoreComponent,
    StoreBlogComponent,
    SitemapComponent,
  ],
  imports: [
    CommonModule,
    BrowserModule,
    HttpClientModule,
    RouterModule,
    AppRoutingModule,
    NgxPaginationModule,
    NgbModule,
    CarouselModule,
    FormsModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    NgxLoadingXModule.forRoot(ngxLoadingXConfig),
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    SidebarModule.forRoot(),
    AgmCoreModule.forRoot({
      apiKey: ''
    }),
    SocialLoginModule
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,
      useClass:TokenInterceptorService,
      multi : true
    },
    ConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory : ConfigFactory,
      multi:true,
      deps:[ConfigService]
    },
    {
    provide: 'SocialAuthServiceConfig',
    useValue: {
      autoLogin: false,
      providers: [
        {
          id: GoogleLoginProvider.PROVIDER_ID,
          provider: new GoogleLoginProvider('488976902144-7jkotjb79kf42f30orsto8s5vr3pmek0.apps.googleusercontent.com')
        },
         {
           id: FacebookLoginProvider.PROVIDER_ID,
           provider: new FacebookLoginProvider('319971992806950')
         }
      ]
    } as SocialAuthServiceConfig,
  }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
