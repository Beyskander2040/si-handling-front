import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerieVolsDetailsComponent } from './serie-vols-details.component';

describe('SerieVolsDetailsComponent', () => {
  let component: SerieVolsDetailsComponent;
  let fixture: ComponentFixture<SerieVolsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerieVolsDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerieVolsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
