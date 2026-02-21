import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // pour *ngFor, *ngIf
import { FormsModule } from '@angular/forms';     // pour [(ngModel)]
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { RendezvousService } from '../services/rendezvous.service';

@Component({
  selector: 'app-rendezvous',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './rendezvous.component.html',
  styleUrls: ['./rendezvous.component.css']
})
export class RendezvousComponent implements OnInit {
  rendezvousList: any[] = [];
  patients: any[] = []; 
  medecins: any[] = [];

  dateRdv: string = '';
  heureRdv: string = '';
  idPa: string = '';
  idMed: string = '';
  idSec: string = '1'; // Exemple : secrétaire connectée

  constructor(private rvService: RendezvousService, private http: HttpClient) {}

  ngOnInit() {
    // Charger patients puis médecins, puis rendez-vous
    this.http.get<any[]>('http://localhost:3000/api/patients').subscribe(patients => {
      this.patients = patients;
      this.http.get<any[]>('http://localhost:3000/api/medecins').subscribe(medecins => {
        this.medecins = medecins;
        this.loadRendezvous(); // on attend que tout soit chargé avant
      });
    });
  }

  // Créer un rendez-vous
  createRendezvous() {
    const rv = {
      dateRdv: this.dateRdv,
      heureRdv: this.heureRdv,
      idPa: this.idPa,
      idMed: this.idMed,
      idSec: this.idSec
    };
    this.rvService.createRendezvous(rv).subscribe(() => {
      alert("Rendez-vous créé !");
      this.loadRendezvous();
    });
  }

  // Récupérer la liste des rendez-vous et enrichir avec noms/prénoms
  loadRendezvous() {
    this.rvService.getRendezvous().subscribe(rvs => {
      this.rendezvousList = rvs.map(rv => {
        const patient = this.patients.find(p => p.id == rv.idPa);
        const medecin = this.medecins.find(m => m.id == rv.idMed);
        return {
          ...rv,
          patientNom: patient?.nom,
          patientPrenom: patient?.prenom,
          medecinNom: medecin?.nom,
          medecinPrenom: medecin?.prenom,
          specialite: medecin?.specialite
        };
      });
    });
  }

  // Modifier un rendez-vous
  updateRendezvous(rv: any) {
    const newDate = prompt("Nouvelle date (YYYY-MM-DD):", rv.dateRdv);
    const newHeure = prompt("Nouvelle heure (HH:MM):", rv.heureRdv);
    if (newDate && newHeure) {
      this.rvService.updateRendezvous(rv.id, {
        dateRdv: newDate,
        heureRdv: newHeure,
        idMed: rv.idMed,
        idPa: rv.idPa,
        idSec: rv.idSec
      }).subscribe(() => {
        alert("Rendez-vous modifié !");
        this.loadRendezvous();
      });
    }
  }

  // Supprimer un rendez-vous
  deleteRendezvous(rv: any) {
    if (confirm("Supprimer ce rendez-vous ?")) {
      this.rvService.deleteRendezvous(rv.id).subscribe(() => {
        alert("Rendez-vous supprimé !");
        this.loadRendezvous();
      });
    }
  }
}
