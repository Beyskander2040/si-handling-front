import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationAddComponent } from './invitation-add.component';

describe('InvitationAddComponent', () => {
  let component: InvitationAddComponent;
  let fixture: ComponentFixture<InvitationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvitationAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvitationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
