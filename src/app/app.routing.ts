import { BannerBooksComponent } from './website/banner-books/banner-books.component';

import { ComingSoonComponent } from './website/coming-soon/coming-soon.component';
import { CategoriesComponent } from './website/categories/categories.component';
import { EnglishBookComponent } from './website/english-book/english-book.component';
import { ContactUsComponent } from './website/pages/contact-us/contact-us.component';
import { OrderTrackingComponent } from './website/pages/order-tracking/order-tracking.component';
import { HowToOrderComponent } from './website/pages/how-to-order/how-to-order.component';
import { NgModule } from '@angular/core';
import { CommonModule, } from '@angular/common';
import { BrowserModule  } from '@angular/platform-browser';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './website/home/home.component';
import { BookDetailsComponent } from './website/book-details/book-details.component';
import { CustomerAuthComponent } from './Auth/customer-auth/customer-auth.component';
import { PagesComponent } from './pages/pages.component';
import { AccountComponent } from './website/account/account.component';
import { EditComponent } from './website/account/edit/edit.component';
import { AddressComponent } from './website/account/address/address.component';
import { OrderComponent } from './website/account/order/order.component';
import { WishlistComponent } from './website/account/wishlist/wishlist.component';
import { ReviewComponent } from './website/account/review/review.component';
import { RewardComponent } from './website/account/reward/reward.component';
import { DashboardComponent } from './website/account/dashboard/dashboard.component';
import { ShopingBagComponent } from './website/shoping-bag/shoping-bag.component';
import { RegistrationComponent } from './Auth/registration/registration.component';
import { AuthGuard } from './guard/auth.guard';
import { ErrorComponent } from './website/error/error.component';
import { CheckoutComponent } from './website/checkout/checkout.component';
import { LoginGuard } from './guard/login.guard';
import { FilterAuthorComponent } from './website/filter-author/filter-author.component';
import { RefundPolicyComponent } from './website/pages/refund-policy/refund-policy.component';
import { ReturnPolicyComponent } from './website/pages/return-policy/return-policy.component';
import { TermsAndConditionComponent } from './website/pages/terms-and-condition/terms-and-condition.component';
import { PrivacyPolicyComponent } from './website/pages/privacy-policy/privacy-policy.component';
import { AdvanceFilterComponent } from './website/advance-filter/advance-filter.component';
import { ResetPasswordComponent } from './Auth/reset-password/reset-password.component';
import { StoreComponent } from './website/store/store.component';
import { StoreBlogComponent } from './website/store-blog/store-blog.component';
import { SitemapComponent } from './website/pages/sitemap/sitemap.component';

const routes: Routes =[
  {
    path: 'login',
    canActivate :[LoginGuard],
    component: CustomerAuthComponent,
  }, 
  {
    path: 'sign-up/:flag',
    canActivate :[LoginGuard],
    component: RegistrationComponent,
  }, 
  {
    path: 'reset-password/:email/:token',
    component: ResetPasswordComponent,
  },
  /* {
    path: 'store',
    component: StoreComponent,
  }, */
   {
        path:'mastercheckout', component: CheckoutComponent
      },
  {
    path: '',
    component: PagesComponent,
    children: [
      {
        path:'', component: HomeComponent
      },
      {
        path:'cart/checkout', component: ShopingBagComponent
      },
      {
        path: 'sitemap',
        component: SitemapComponent,
      },
      {
        path: 'contact-us',
        component: ContactUsComponent,
      },
     
      {
        path: 'privacy-policy',
        component: PrivacyPolicyComponent,
      },
      {
        path: 'refund-policy',
        component: RefundPolicyComponent,
      },
      {
        path: 'return-policy',
        component: ReturnPolicyComponent,
      },
      {
        path: 'terms-and-condition',
        component: TermsAndConditionComponent,
      },
      {
        path: 'tracking-order',
        component: OrderTrackingComponent,
      },

      {
        path: ':slug/:isbn_number/details',
        component: BookDetailsComponent,
      },
      {
        path: 'english-book',
        component: EnglishBookComponent,
      },
      {
        path: ':bannertype/banner-book/:slug',
        component: BannerBooksComponent,
      },
      {
        path: 'english-book/:slug',
        component: CategoriesComponent,
      },
      {
        path: 'author/:uuid/books',
        component: FilterAuthorComponent,
      },   
      {
        path: 'track-order',
        component: OrderTrackingComponent,
      },
      {
        path: 'blog',
        component: StoreComponent,
      },
      {
        path: 'blog/:uuid',
        component: StoreBlogComponent,
      },
      {
        path: 'customer/account',
        component:AccountComponent,
        children: [
          {path: '',canActivate: [AuthGuard], component:DashboardComponent },
          {path: 'edit', canActivate: [AuthGuard], component:EditComponent },
          {path: 'address', canActivate: [AuthGuard], component: AddressComponent },
          {path: 'order', canActivate: [AuthGuard], component: OrderComponent },
          {path: 'wishlist', canActivate: [AuthGuard], component: WishlistComponent },
          {path: 'reviews', canActivate: [AuthGuard], component: ReviewComponent},
          {path: 'rewardpoints', component: RewardComponent },
        ]
      },
      {
        path: 'advance/filter/:data',
        component: AdvanceFilterComponent,
      },
     
      {
        path: ':filter-data',
        component: ComingSoonComponent,
      },
      {
        path: 'faq/:faq',
        component: HowToOrderComponent,
      },
      {
        path:'**',
        component:ErrorComponent
      }
    ]
  }, 
   
];

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
  exports: [
  ],
})
export class AppRoutingModule { }
export const routingComponents=[
    HomeComponent,BookDetailsComponent
]
