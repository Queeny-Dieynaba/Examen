import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // pour *ngFor, *ngIf
import { FormsModule } from '@angular/forms';     // pour [(ngModel)]
import { MedecinService } from '../services/medecin.service';

@Component({
  selector: 'app-medecins',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medecins.component.html',
  styleUrls: ['./medecins.component.css']
})
export class MedecinsComponent implements OnInit {
  medecins: any[] = [];

  // Champs du formulaire
  nom: string = '';
  prenom: string = '';
  specialite: string = '';
  telephone: string = '';   // ✅ revenir à "telephone"

  constructor(private medecinService: MedecinService) {}

  ngOnInit() {
    this.getMedecins();
  }

  // Récupérer la liste des médecins
  getMedecins() {
    this.medecinService.getMedecins().subscribe(data => {
      this.medecins = data;
    });
  }

  // Créer un médecin
  createMedecin() {
  const medecin = {
    nom: this.nom,
    prenom: this.prenom,
    specialite: this.specialite,
    telephone: this.telephone   
  };
  this.medecinService.createMedecin(medecin).subscribe((newMedecin) => {
    alert("Médecin ajouté !");
    this.medecins.push(newMedecin);
    this.resetForm();
  });
}


  // Modifier un médecin
  updateMedecin(m: any) {
    const newNom = prompt("Nouveau nom :", m.nom);
    const newPrenom = prompt("Nouveau prénom :", m.prenom);
    const newSpecialite = prompt("Nouvelle spécialité :", m.specialite);
    const newTelephone = prompt("Nouveau téléphone :", m.telephone);  
    
    if (newNom && newPrenom && newSpecialite && newTelephone) {
      this.medecinService.updateMedecin(m._id, {
        nom: newNom,
        prenom: newPrenom,
        specialite: newSpecialite,
        telephone: newTelephone 
      }).subscribe(() => {
        alert("Médecin modifié !");
        this.getMedecins();
      });
    }
  }

  // Supprimer un médecin
  deleteMedecin(m: any) {
    if (confirm("Supprimer ce médecin ?")) {
      this.medecinService.deleteMedecin(m._id).subscribe(() => {
        alert("Médecin supprimé !");
        this.getMedecins();
      });
    }
  }

  // Réinitialiser le formulaire
  resetForm() {
    this.nom = '';
    this.prenom = '';
    this.specialite = '';
    this.telephone = '';  
  }
}
