import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
export interface Passager {
  id: number;
  nom: string;
  prenom: string;
  referenceVol: string;
  compagnieId: number;
}
export interface Salon {
  id: number;
  nom: string;
  terminal: string;
  actif: boolean;
}
export interface Invite {
  id: number;
  nom: string;
  prenom: string;
  email: string;
}
export interface AccesSalonRapport {
  id: number;
  nomPassager: string;           // nom + prénom concaténés
  referenceVol: string;
  salonNom: string;
  typeAcces: string;             // CLASSE ou FIDELITE
  nomClasseOuCarte?: string;     // nom de la classe ou carte
  tarif?: number;                // tarif de la classe ou carte
  nombreInvites: number;
  modeVerification: string;
  heureEntree: string;           // ISO string
  heureSortie: string;           // ISO string
  statutFacturation: string;
}
export interface AccesSalonRapportWithTotal {
  accesList: AccesSalonRapport[];
  montantTotal: number;          // somme de tous les tarifs
}
@Injectable({
  providedIn: 'root'
})
export class JournaldescompagniesService {
// adapte l'url selon ton backend
       private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
       private baseUrl = `${environment.apiUrl}/acces-salon`;  

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const lsValue = localStorage.getItem(this.authLocalStorageToken);
    const authData = lsValue ? JSON.parse(lsValue) : null;

    if (!authData?.authToken) {
      throw new Error('Authentication token is missing');
    }

    return new HttpHeaders({
      Authorization: `Bearer ${authData.authToken}`
    });
  }


getAccesParCompagnie(id: number): Observable<AccesSalonRapportWithTotal> {
  const url = `${this.baseUrl}/rapport/compagnie/${id}`;
  return this.http.get<AccesSalonRapportWithTotal>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(response => console.log('[getAccesParCompagnie] Response:', response)),
    catchError(this.handleError)
  );
}

 private handleError(error: any) {
    console.error('API error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }


}
