import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopingBagComponent } from './shoping-bag.component';

describe('ShopingBagComponent', () => {
  let component: ShopingBagComponent;
  let fixture: ComponentFixture<ShopingBagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShopingBagComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShopingBagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
