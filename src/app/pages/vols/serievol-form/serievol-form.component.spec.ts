import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerievolFormComponent } from './serievol-form.component';

describe('SerievolFormComponent', () => {
  let component: SerievolFormComponent;
  let fixture: ComponentFixture<SerievolFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerievolFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerievolFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
