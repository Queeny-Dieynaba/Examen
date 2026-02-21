import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedecinsComponent } from './medecins.component';

describe('MedecinsComponent', () => {
  let component: MedecinsComponent;
  let fixture: ComponentFixture<MedecinsComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedecinsComponent]   // <-- comme ton composant est standalone
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedecinsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
