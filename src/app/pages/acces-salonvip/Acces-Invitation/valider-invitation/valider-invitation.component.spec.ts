import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValiderInvitationComponent } from './valider-invitation.component';

describe('ValiderInvitationComponent', () => {
  let component: ValiderInvitationComponent;
  let fixture: ComponentFixture<ValiderInvitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValiderInvitationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValiderInvitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
