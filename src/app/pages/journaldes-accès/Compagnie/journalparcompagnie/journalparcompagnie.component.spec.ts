import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalparcompagnieComponent } from './journalparcompagnie.component';

describe('JournalparcompagnieComponent', () => {
  let component: JournalparcompagnieComponent;
  let fixture: ComponentFixture<JournalparcompagnieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JournalparcompagnieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JournalparcompagnieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
