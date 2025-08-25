import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClasseVoyageDetailComponent } from './classe-voyage-detail.component';

describe('ClasseVoyageDetailComponent', () => {
  let component: ClasseVoyageDetailComponent;
  let fixture: ComponentFixture<ClasseVoyageDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClasseVoyageDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClasseVoyageDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
