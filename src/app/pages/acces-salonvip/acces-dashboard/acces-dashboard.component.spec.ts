import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccesDashboardComponent } from './acces-dashboard.component';

describe('AccesDashboardComponent', () => {
  let component: AccesDashboardComponent;
  let fixture: ComponentFixture<AccesDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccesDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccesDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
