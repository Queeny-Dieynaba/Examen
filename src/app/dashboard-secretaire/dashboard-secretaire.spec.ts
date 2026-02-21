import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardSecretaireComponent } from './dashboard-secretaire.component';

describe('DashboardSecretaireComponent', () => {
  let component: DashboardSecretaireComponent;
  let fixture: ComponentFixture<DashboardSecretaireComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardSecretaireComponent]   // <-- comme ton composant est standalone
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardSecretaireComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
