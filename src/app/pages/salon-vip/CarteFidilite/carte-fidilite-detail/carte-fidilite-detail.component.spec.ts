import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteFidiliteDetailComponent } from './carte-fidilite-detail.component';

describe('CarteFidiliteDetailComponent', () => {
  let component: CarteFidiliteDetailComponent;
  let fixture: ComponentFixture<CarteFidiliteDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteFidiliteDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteFidiliteDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
