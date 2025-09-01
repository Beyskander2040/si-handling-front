import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalDashboardComponent } from './journal-dashboard.component';

describe('JournalDashboardComponent', () => {
  let component: JournalDashboardComponent;
  let fixture: ComponentFixture<JournalDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JournalDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
