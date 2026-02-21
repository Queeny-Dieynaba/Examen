const fs = require('fs');

// Fichiers JSON
const patientsFile = './patients.json';
const medecinsFile = './medecins.json';
const rendezvousFile = './rendezvous.json';

// Fonctions utilitaires
function readData(file) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Charger les données
const patients = readData(patientsFile);
const medecins = readData(medecinsFile);
let rendezvous = readData(rendezvousFile);

// Corriger chaque rendez-vous
rendezvous = rendezvous.map(rv => {
  const patient = patients.find(p => p.id === rv.idPa);
  const medecin = medecins.find(m => m.id === rv.idMed);

  return {
    id: rv.id || Date.now(),
    dateRdv: rv.dateRdv || "2026-02-21",
    heureRdv: rv.heureRdv || "10:00",
    patientNom: patient ? patient.nom : rv.patientNom || "",
    patientPrenom: patient ? patient.prenom : rv.patientPrenom || "",
    medecinNom: medecin ? medecin.nom : rv.medecinNom || "",
    medecinPrenom: medecin ? medecin.prenom : rv.medecinPrenom || "",
    specialite: medecin ? medecin.specialite : rv.specialite || "",
    idSec: rv.idSec || "1"
  };
});

// Sauvegarder le fichier corrigé
writeData(rendezvousFile, rendezvous);

console.log(" rendezvous.json corrigé avec succès !");
