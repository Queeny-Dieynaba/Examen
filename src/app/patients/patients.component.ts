import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.css']
})
export class PatientsComponent implements OnInit {
  patients: any[] = [];

  // Champs du formulaire d'ajout
  nom = '';
  prenom = '';
  age: number | null = null;
  dateRdv = '';
  heureRdv = '';
  telephone = '';
  adresse = '';

  constructor(private patientService: PatientService) {}

  ngOnInit() {
    this.getPatients();
  }

  getPatients() {
    this.patientService.getPatients().subscribe(data => {
      this.patients = data;
    });
  }

  createPatient() {
    const patient = {
      nom: this.nom,
      prenom: this.prenom,
      age: this.age,
      dateRdv: this.dateRdv,
      heureRdv: this.heureRdv,
      telephone: this.telephone,
      adresse: this.adresse
    };
    this.patientService.createPatient(patient).subscribe(() => {
      alert("Patient ajouté !");
      this.getPatients();
      this.resetForm();
    });
  }

  updatePatient(p: any) {
    // Ici on peut modifier directement tous les champs
    this.patientService.updatePatient(p.id, {
      nom: p.nom,
      prenom: p.prenom,
      age: p.age,
      dateRdv: p.dateRdv,
      heureRdv: p.heureRdv,
      telephone: p.telephone,
      adresse: p.adresse
    }).subscribe(() => {
      alert("Patient modifié !");
      this.getPatients();
    });
  }

  deletePatient(p: any) {
    if (confirm("Supprimer ce patient ?")) {
      this.patientService.deletePatient(p.id).subscribe(() => {
        alert("Patient supprimé !");
        this.getPatients();
      });
    }
  }

  resetForm() {
    this.nom = '';
    this.prenom = '';
    this.age = null;
    this.dateRdv = '';
    this.heureRdv = '';
    this.telephone = '';
    this.adresse = '';
  }
}
