import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassevoyageComponent } from './classevoyage.component';

describe('ClassevoyageComponent', () => {
  let component: ClassevoyageComponent;
  let fixture: ComponentFixture<ClassevoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassevoyageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassevoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
