import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // pour *ngFor, *ngIf

@Component({
  selector: 'app-dashboard-secretaire',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-secretaire.component.html',
  styleUrls: ['./dashboard-secretaire.component.css']
})
export class DashboardSecretaireComponent implements OnInit {

  // Exemple de données affichées dans le tableau de bord
  username: string = 'Secrétaire';
  notifications: string[] = [
    '3 nouveaux patients enregistrés',
    '2 rendez-vous à confirmer',
    'Un médecin a mis à jour ses disponibilités'
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    // Ici tu pourrais charger les vraies données depuis ton backend
  }

  // Navigation vers la gestion des patients
  goToPatients() {
    this.router.navigate(['/patients']);
  }

  // Navigation vers la gestion des médecins
  goToMedecins() {
    this.router.navigate(['/medecins']);
  }

  // Navigation vers la gestion des rendez-vous
  goToRendezvous() {
    this.router.navigate(['/rendezvous']);
  }

  // Déconnexion
  logout() {
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }
}
