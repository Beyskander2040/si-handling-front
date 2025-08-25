import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCarteFidiliteComponent } from './create-carte-fidilite.component';

describe('CreateCarteFidiliteComponent', () => {
  let component: CreateCarteFidiliteComponent;
  let fixture: ComponentFixture<CreateCarteFidiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCarteFidiliteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCarteFidiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
