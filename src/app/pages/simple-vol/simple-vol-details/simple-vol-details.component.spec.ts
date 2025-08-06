import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleVolDetailsComponent } from './simple-vol-details.component';

describe('SimpleVolDetailsComponent', () => {
  let component: SimpleVolDetailsComponent;
  let fixture: ComponentFixture<SimpleVolDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleVolDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleVolDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
