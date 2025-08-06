import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleVolListingComponent } from './simple-vol-listing.component';

describe('SimpleVolListingComponent', () => {
  let component: SimpleVolListingComponent;
  let fixture: ComponentFixture<SimpleVolListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleVolListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleVolListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
