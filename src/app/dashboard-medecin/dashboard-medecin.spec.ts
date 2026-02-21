import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardMedecinComponent } from './dashboard-medecin.component';

describe('DashboardMedecinComponent', () => {
  let component: DashboardMedecinComponent;
  let fixture: ComponentFixture<DashboardMedecinComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardMedecinComponent]   // <-- comme ton composant est standalone
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardMedecinComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
