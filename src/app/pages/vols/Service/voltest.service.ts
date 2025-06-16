import { Injectable } from '@angular/core';
import { AeroportDTO } from '../../aereport/Service/aererportservicetest.service';
import { CompagnieAerienneDTO } from '../../compagnies/Service/compagnies-service-test';
import { AvionDTO } from '../../type-avion/Service/avion-service-test';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';


export interface SerieVolDTO {
  id: number;
  codeVol: string;
  compagnie: CompagnieAerienneDTO;
  aeroportDepart: AeroportDTO;
  aeroportArrivee: AeroportDTO;
  avion: AvionDTO;
 joursSemaine: string[]; // 1 = Lundi ... 7 = Dimanche
  dateDebut: string; // ISO string (ou Date si tu préfères)
  dateFin: string;
  heureDepart: string; // 'HH:mm:ss'
  heureArrivee: string;
  statut: string;
  commentaires: string;
}
export interface DataTablesResponse {
    draw?: number;
    recordsTotal: number;
    recordsFiltered: number;
    data: any[];
}


@Injectable({
  providedIn: 'root'
})
export class VoltestService {
    private baseUrl = 'http://localhost:8222/api/vols';
    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;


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
    getAllSerieVols(): Observable<SerieVolDTO[]> {
    return this.http.get<SerieVolDTO[]>(`${this.baseUrl}/allSerie`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAllSerieVols] Response:', response)),
      catchError(this.handleError)
    );
  }
addSerieVol(payload: any): Observable<SerieVolDTO> {
  const url = `${this.baseUrl}/addSerieVols`; 
  return this.http.post<SerieVolDTO>(url, payload, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[addSerieVol] Response:', res)),
    catchError(this.handleError)
  );
}

updateSerieVol(id: number, serieVol: any): Observable<any> {
  return this.http.put(`${this.baseUrl}/serievols/${id}`, serieVol);
}

    private handleError(error: any): Observable<never> {
    console.error('[SerieVolService] Error:', error);
    return throwError(() => new Error(error?.message || 'Erreur inconnue'));
  }
}
