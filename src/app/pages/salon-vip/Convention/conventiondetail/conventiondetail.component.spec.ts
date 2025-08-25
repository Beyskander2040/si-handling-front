import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConventiondetailComponent } from './conventiondetail.component';

describe('ConventiondetailComponent', () => {
  let component: ConventiondetailComponent;
  let fixture: ComponentFixture<ConventiondetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConventiondetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConventiondetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
