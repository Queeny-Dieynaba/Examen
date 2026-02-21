import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common'; // pour *ngFor, *ngIf

@Component({
  selector: 'app-dashboard-medecin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-medecin.component.html',
  styleUrls: ['./dashboard-medecin.component.css']
})
export class DashboardMedecinComponent implements OnInit {

  // Exemple de données affichées dans le tableau de bord
  medecinId: string | null = null;
  username: string = 'Médecin';
  notifications: string[] = [
    'Vous avez 4 rendez-vous aujourd’hui',
    'Un patient a mis à jour ses informations',
    'Nouvelle demande de rendez-vous en attente'
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    // Récupérer l'ID du médecin depuis l'URL
    this.medecinId = this.route.snapshot.paramMap.get('id');
    // Ici tu pourrais charger les vraies données depuis ton backend avec medecinId
  }

  // Navigation vers la liste des patients
  goToPatients() {
    this.router.navigate(['/patients']);
  }

  // Navigation vers la liste des rendez-vous
  goToRendezvous() {
    this.router.navigate(['/rendezvous']);
  }

  // Déconnexion
  logout() {
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }
}
