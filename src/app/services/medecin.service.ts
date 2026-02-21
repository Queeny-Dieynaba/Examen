import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Définition du modèle Médecin
export interface Medecin {
  _id?: string;
  nom: string;
  prenom: string;
  specialite: string;
  telephone: string;   // ✅ cohérent avec backend et composant
}

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  // URL cohérente avec ton backend Express
  private apiUrl = 'http://localhost:3000/api/medecins';

  constructor(private http: HttpClient) {}

  // Récupérer tous les médecins
  getMedecins(): Observable<Medecin[]> {
    return this.http.get<Medecin[]>(this.apiUrl);
  }

  // Créer un médecin
  createMedecin(medecin: Medecin): Observable<Medecin> {
    return this.http.post<Medecin>(this.apiUrl, medecin);
  }

  // Mettre à jour un médecin
  updateMedecin(id: string, medecin: Medecin): Observable<Medecin> {
    return this.http.put<Medecin>(`${this.apiUrl}/${id}`, medecin);
  }

  // Supprimer un médecin
  deleteMedecin(id: string): Observable<Medecin> {
    return this.http.delete<Medecin>(`${this.apiUrl}/${id}`);
  }
}
