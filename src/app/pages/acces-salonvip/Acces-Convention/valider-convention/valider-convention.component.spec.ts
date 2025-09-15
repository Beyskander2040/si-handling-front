import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValiderConventionComponent } from './valider-convention.component';

describe('ValiderConventionComponent', () => {
  let component: ValiderConventionComponent;
  let fixture: ComponentFixture<ValiderConventionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValiderConventionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValiderConventionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
