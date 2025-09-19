import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BannerBooksComponent } from './banner-books.component';

describe('BannerBooksComponent', () => {
  let component: BannerBooksComponent;
  let fixture: ComponentFixture<BannerBooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BannerBooksComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BannerBooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
