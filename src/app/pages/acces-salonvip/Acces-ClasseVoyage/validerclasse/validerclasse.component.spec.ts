import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValiderclasseComponent } from './validerclasse.component';

describe('ValiderclasseComponent', () => {
  let component: ValiderclasseComponent;
  let fixture: ComponentFixture<ValiderclasseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValiderclasseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValiderclasseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
