import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvionsListingComponent } from './avions-listing.component';

describe('AvionsListingComponent', () => {
  let component: AvionsListingComponent;
  let fixture: ComponentFixture<AvionsListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvionsListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvionsListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
