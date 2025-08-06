import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerieVolsListingComponent } from './serie-vols-listing.component';

describe('SerieVolsListingComponent', () => {
  let component: SerieVolsListingComponent;
  let fixture: ComponentFixture<SerieVolsListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerieVolsListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerieVolsListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
