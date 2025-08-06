import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompagniesListingComponent } from './compagnies-listing.component';

describe('CompagniesListingComponent', () => {
  let component: CompagniesListingComponent;
  let fixture: ComponentFixture<CompagniesListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompagniesListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompagniesListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
