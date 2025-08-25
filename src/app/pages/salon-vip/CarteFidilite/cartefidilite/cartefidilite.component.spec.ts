import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartefidiliteComponent } from './cartefidilite.component';

describe('CartefidiliteComponent', () => {
  let component: CartefidiliteComponent;
  let fixture: ComponentFixture<CartefidiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartefidiliteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartefidiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
