import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClasseVoyageUpdateComponent } from './classe-voyage-update.component';

describe('ClasseVoyageUpdateComponent', () => {
  let component: ClasseVoyageUpdateComponent;
  let fixture: ComponentFixture<ClasseVoyageUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClasseVoyageUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClasseVoyageUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
