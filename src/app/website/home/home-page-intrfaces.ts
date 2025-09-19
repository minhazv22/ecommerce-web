export interface IHomePageData{
    success:boolean,
    types:boolean,
    bookHighlight?:Object,
    comingSoon?:Object,
    highlights?:Object,
    newReleases?:Object,
    categoriesWiseBook?:Object
  }

  export interface IBanner{
    top_chart: any;
    success:boolean,
    banners?:Object,
  } 
  export interface INavItems{
    success:boolean,
    categories?:Object,
    gifts?:Object,
    magazines?:Object,
  } 
  export interface IProductItem{
    uuid          : string,
    name          : string,
    price         : string,
    discount      : string,
    discount_type : string,
    quentaty      : number
  } 
  export interface ILoginResponse{
    success        : boolean,
    customerToken  : string,
  }
   