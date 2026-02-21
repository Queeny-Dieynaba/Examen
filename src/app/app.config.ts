import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { LoginComponent } from './login/login.component';
import { PatientsComponent } from './patients/patients.component';
import { MedecinsComponent } from './medecins/medecins.component';
import { DashboardSecretaireComponent } from './dashboard-secretaire/dashboard-secretaire.component';
import { DashboardMedecinComponent } from './dashboard-medecin/dashboard-medecin.component';
import { RendezvousComponent } from './rendezvous/rendezvous.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'patients', component: PatientsComponent },
  { path: 'medecins', component: MedecinsComponent },
  { path: 'dashboard-secretaire', component: DashboardSecretaireComponent },
  { path: 'dashboard-medecin/:id', component: DashboardMedecinComponent },
  { path: 'rendezvous', component: RendezvousComponent }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
}; 
