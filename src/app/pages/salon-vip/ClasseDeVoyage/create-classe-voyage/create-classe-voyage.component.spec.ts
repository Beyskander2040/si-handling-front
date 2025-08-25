import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateClasseVoyageComponent } from './create-classe-voyage.component';

describe('CreateClasseVoyageComponent', () => {
  let component: CreateClasseVoyageComponent;
  let fixture: ComponentFixture<CreateClasseVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateClasseVoyageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateClasseVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
