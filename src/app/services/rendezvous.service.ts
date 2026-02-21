import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RendezvousService {
  private apiUrl = 'http://localhost:3000/api/rendezvous';

  constructor(private http: HttpClient) {}

  // Récupérer tous les rendez-vous
  getRendezvous(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Créer un rendez-vous
  createRendezvous(rendezvous: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, rendezvous);
  }

  // Mettre à jour un rendez-vous
  updateRendezvous(id: number, rendezvous: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, rendezvous);
  }

  // Supprimer un rendez-vous
  deleteRendezvous(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
