import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AereportlistingComponent } from './aereportlisting.component';

describe('AereportlistingComponent', () => {
  let component: AereportlistingComponent;
  let fixture: ComponentFixture<AereportlistingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AereportlistingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AereportlistingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
