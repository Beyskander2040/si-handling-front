import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationsListingComponent } from './invitations-listing.component';

describe('InvitationsListingComponent', () => {
  let component: InvitationsListingComponent;
  let fixture: ComponentFixture<InvitationsListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvitationsListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvitationsListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
