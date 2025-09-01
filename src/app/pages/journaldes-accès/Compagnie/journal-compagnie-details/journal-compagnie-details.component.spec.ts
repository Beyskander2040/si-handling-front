import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalCompagnieDetailsComponent } from './journal-compagnie-details.component';

describe('JournalCompagnieDetailsComponent', () => {
  let component: JournalCompagnieDetailsComponent;
  let fixture: ComponentFixture<JournalCompagnieDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalCompagnieDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JournalCompagnieDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
