// Import des modules nécessaires
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --- Fonctions utilitaires ---
function readData(file) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// --- Fichiers JSON ---
const patientsFile = './patients.json';
const medecinsFile = './medecins.json';
const rendezvousFile = './rendezvous.json';

// --- Données fixes (secrétaires initiaux) ---
let secretaires = [
  { id: 1, nom: "Diallo", prenom: "Awa", username: "Queeny", password: "123" }
];

// --- Route de test ---
app.get('/', (req, res) => {
  res.send('API Clinique avec persistance JSON 🚀');
});

// --- Route de login ---
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const sec = secretaires.find(s => s.username === username && s.password === password);
  if (sec) return res.json({ role: "secretaire", id: sec.id });

  const medecins = readData(medecinsFile);
  const med = medecins.find(m => m.username === username && m.password === password);
  if (med) {
    return res.json({
      role: "medecin",
      id: med.id,
      prenom: med.prenom,
      nom: med.nom,
      specialite: med.specialite,
      telephone: med.telephone
    });
  }

  res.status(401).json({ message: "Identifiants invalides" });
});

// --- CRUD Patients ---
app.get('/api/patients', (req, res) => res.json(readData(patientsFile)));

app.post('/api/patients', (req, res) => {
  const patients = readData(patientsFile);
  const patient = { id: Date.now(), ...req.body };
  patients.push(patient);
  writeData(patientsFile, patients);
  res.status(201).json(patient);
});

app.put('/api/patients/:id', (req, res) => {
  let patients = readData(patientsFile);
  const id = parseInt(req.params.id);
  const index = patients.findIndex(p => p.id === id);
  if (index !== -1) {
    patients[index] = { ...patients[index], ...req.body };
    writeData(patientsFile, patients);
    res.json(patients[index]);
  } else {
    res.status(404).json({ message: "Patient non trouvé" });
  }
});

app.delete('/api/patients/:id', (req, res) => {
  let patients = readData(patientsFile);
  const id = parseInt(req.params.id);
  patients = patients.filter(p => p.id !== id);
  writeData(patientsFile, patients);
  res.json({ message: "Patient supprimé" });
});

// --- CRUD Médecins ---
app.get('/api/medecins', (req, res) => res.json(readData(medecinsFile)));

app.post('/api/medecins', (req, res) => {
  const medecins = readData(medecinsFile);
  const medecin = { id: Date.now(), ...req.body };
  medecins.push(medecin);
  writeData(medecinsFile, medecins);
  res.status(201).json(medecin);
});

app.put('/api/medecins/:id', (req, res) => {
  let medecins = readData(medecinsFile);
  const id = parseInt(req.params.id);
  const index = medecins.findIndex(m => m.id === id);
  if (index !== -1) {
    medecins[index] = { ...medecins[index], ...req.body };
    writeData(medecinsFile, medecins);
    res.json(medecins[index]);
  } else {
    res.status(404).json({ message: "Médecin non trouvé" });
  }
});

app.delete('/api/medecins/:id', (req, res) => {
  let medecins = readData(medecinsFile);
  const id = parseInt(req.params.id);
  medecins = medecins.filter(m => m.id !== id);
  writeData(medecinsFile, medecins);
  res.json({ message: "Médecin supprimé" });
});

// --- CRUD Rendez-vous ---
app.get('/api/rendezvous', (req, res) => {
  res.json(readData(rendezvousFile));
});

app.post('/api/rendezvous', (req, res) => {
  const rendezvous = readData(rendezvousFile);
  const patients = readData(patientsFile);
  const medecins = readData(medecinsFile);

  const patient = patients.find(p => p.id === parseInt(req.body.idPa));
  const medecin = medecins.find(m => m.id === parseInt(req.body.idMed));

  const rv = {
    id: Date.now(),
    dateRdv: req.body.dateRdv,
    heureRdv: req.body.heureRdv,
    patientNom: patient ? patient.nom : '',
    patientPrenom: patient ? patient.prenom : '',
    medecinNom: medecin ? medecin.nom : '',
    medecinPrenom: medecin ? medecin.prenom : '',
    specialite: medecin ? medecin.specialite : '',
    idSec: req.body.idSec
  };

  rendezvous.push(rv);
  writeData(rendezvousFile, rendezvous);
  res.status(201).json(rv);
});

app.put('/api/rendezvous/:id', (req, res) => {
  let rendezvous = readData(rendezvousFile);
  const id = parseInt(req.params.id);
  const index = rendezvous.findIndex(r => r.id === id);

  if (index !== -1) {
    const patients = readData(patientsFile);
    const medecins = readData(medecinsFile);

    const patient = patients.find(p => p.id === parseInt(req.body.idPa));
    const medecin = medecins.find(m => m.id === parseInt(req.body.idMed));

    rendezvous[index] = {
      ...rendezvous[index],
      dateRdv: req.body.dateRdv,
      heureRdv: req.body.heureRdv,
      patientNom: patient ? patient.nom : rendezvous[index].patientNom,
      patientPrenom: patient ? patient.prenom : rendezvous[index].patientPrenom,
      medecinNom: medecin ? medecin.nom : rendezvous[index].medecinNom,
      medecinPrenom: medecin ? medecin.prenom : rendezvous[index].medecinPrenom,
      specialite: medecin ? medecin.specialite : rendezvous[index].specialite,
      idSec: req.body.idSec || rendezvous[index].idSec
    };

    writeData(rendezvousFile, rendezvous);
    res.json(rendezvous[index]);
  } else {
    res.status(404).json({ message: "Rendez-vous non trouvé" });
  }
});

app.delete('/api/rendezvous/:id', (req, res) => {
  let rendezvous = readData(rendezvousFile);
  const id = parseInt(req.params.id);
  rendezvous = rendezvous.filter(r => r.id !== id);
  writeData(rendezvousFile, rendezvous);
  res.json({ message: "Rendez-vous supprimé" });
});

// --- Lancement du serveur ---
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur http://localhost:${PORT}`);
});
