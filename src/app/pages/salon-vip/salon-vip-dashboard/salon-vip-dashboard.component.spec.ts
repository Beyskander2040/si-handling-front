import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalonVipDashboardComponent } from './salon-vip-dashboard.component';

describe('SalonVipDashboardComponent', () => {
  let component: SalonVipDashboardComponent;
  let fixture: ComponentFixture<SalonVipDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalonVipDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalonVipDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
