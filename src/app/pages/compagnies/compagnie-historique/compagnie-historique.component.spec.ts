import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompagnieHistoriqueComponent } from './compagnie-historique.component';

describe('CompagnieHistoriqueComponent', () => {
  let component: CompagnieHistoriqueComponent;
  let fixture: ComponentFixture<CompagnieHistoriqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompagnieHistoriqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompagnieHistoriqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
