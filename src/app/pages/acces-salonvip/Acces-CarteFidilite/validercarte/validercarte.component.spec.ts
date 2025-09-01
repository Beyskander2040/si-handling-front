import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidercarteComponent } from './validercarte.component';

describe('ValidercarteComponent', () => {
  let component: ValidercarteComponent;
  let fixture: ComponentFixture<ValidercarteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidercarteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidercarteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
