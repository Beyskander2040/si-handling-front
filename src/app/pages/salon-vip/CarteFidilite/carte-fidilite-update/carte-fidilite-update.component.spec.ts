import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteFidiliteUpdateComponent } from './carte-fidilite-update.component';

describe('CarteFidiliteUpdateComponent', () => {
  let component: CarteFidiliteUpdateComponent;
  let fixture: ComponentFixture<CarteFidiliteUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteFidiliteUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteFidiliteUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
