import { Injectable } from '@angular/core';
import { AeroportDTO } from '../../aereport/Service/aererportservicetest.service';
import { CompagnieAerienneDTO } from '../../compagnies/Service/compagnies-service-test';
import { AvionDTO } from '../../type-avion/Service/avion-service-test';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';


export interface VolResponseDto {
  id: number;
  compagnie: CompagnieAerienneDTO;
  aeroportDepart: AeroportDTO;
  aeroportArrivee: AeroportDTO;
  aeroportEscale?: AeroportDTO; // optionnel
  terminalDepart?: TerminalDTO; // optionnel
  terminalArrivee?: TerminalDTO; // optionnel
  avion: AvionDTO;
  heurePlanifieeArrivee: string;
  heureReelleArrivee: string;
  heurePlanifieeDepart: string;
  heureReelleDepart: string;
    statutVol: SatutVolDTO;
  commentaires: string;
  serieVol: SerieVolDTO;
  typeVol: TypeVol;
  code: string;
  dateVol:Date;
}
export enum SatutVolDTO {
  ARRIVER = 'ARRIVER',
  RETARDE = 'RETARDE',
  ANNULER = 'ANNULER',
  PARTI = 'PARTI',
  PLANIFIER = 'PLANIFIER'
}
interface TerminalDTO {
  id: number;
  nom: string;
}
export interface VolRequestDto {
  compagnieId: number;
  aeroportDepartId: number;
  terminalDepartId?: number;
  aeroportArriveeId: number;
  terminalArriveeId?: number;
  aeroportEscaleId?: number;
  avionId: number;
  heurePlanifieeArrivee: string;
  heureReelleArrivee: string;
  heurePlanifieeDepart: string;
  heureReelleDepart: string;
  statutVol: string;
  commentaires: string;
  serie: string;
  typeVol: TypeVol;
  code: string;
}
 
export enum TypeVol {
  J = 'J', // Normal Service – Scheduled Passenger
  C = 'C', // Passenger Only – Charter Passenger
  B = 'B', // Shuttle Mode – Additional Flights Passenger
  G = 'G', // Normal Service – Additional Flights Passenger
  S = 'S'  // Shuttle Mode – Scheduled Passenger
}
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
typeVol: [TypeVol.J],  
   terminal?: {
    id?: number;
    nom: string;
  };

}
export interface VolDTO {
  id: number;
  heurePlanifieeDepart: Date; // ISO string
  heurePlanifieeArrivee: Date;
  statutVol: string;
  accompli: boolean;
}
export interface SerieVolDetailsDTO {
  id: number;
  codeVol: string;
  compagnie: string;
  aeroportDepart: string;
  aeroportArrivee: string;
  avion: string;
  vols: VolDTO[];
}
export interface DataTablesResponse {
    draw?: number;
    recordsTotal: number;
    recordsFiltered: number;
    data: any[];
}

export interface VolDTO1 {
  code: string;
}
@Injectable({
  providedIn: 'root'
})
export class VoltestService {
    // private baseUrl = 'http://localhost:8222/api/vols';
    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
    private baseUrl = `${environment.apiUrl}/vols`;  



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
  getTodayVols(): Observable<VolDTO1[]> {
    return this.http.get<VolDTO1[]>(`${this.baseUrl}/aujourdhui`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getTodayVols] Response:', response)),
      catchError(this.handleError)
    );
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
deleteSerieVol(serieVolId: number): Observable<any> {
  const url = `${this.baseUrl}/deleteserie/${serieVolId}`;
  return this.http.delete<any>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log(`[deleteSerieVol] Série supprimée:`, res)),
    catchError(this.handleError)
  );
}


updateSerieVol(id: number, serieVol: any): Observable<any> {
  return this.http.put(`${this.baseUrl}/serievols/${id}`, serieVol);
}

getSerieVolDetails(id: number): Observable<SerieVolDetailsDTO> {
  const url = `${this.baseUrl}/serie-vol/${id}/details`;
  return this.http.get<SerieVolDetailsDTO>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[getSerieVolDetails] Response:', res)),
    catchError(this.handleError)
  );
}

 importSeriesFromExcel(file: File, aeroportArriveeId: number): Observable<any> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('aereportId', aeroportArriveeId.toString());

  return this.http.post(`${this.baseUrl}/slotx`, formData, {
    headers: this.getAuthHeaders(), // Assurez-vous que ce header n'inclut PAS 'Content-Type' : multipart/form-data est automatiquement géré
    withCredentials: true
  }).pipe(
    tap(res => console.log('[importSeriesFromExcel] Response:', res)),
    catchError(this.handleError)
  );
}





/// Simple vol section



getAllVolsIndiv(): Observable<VolResponseDto[]> {
  return this.http.get<VolResponseDto[]>(`${this.baseUrl}/allINDIV`, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(data => console.log('[getAllVolsIndiv] Vols:', data)),
    catchError(this.handleError)
  );
}
getSimpleVolDetails(id: number): Observable<VolResponseDto> {
  const url = `${this.baseUrl}/getById/${id}`;
  return this.http.get<VolResponseDto>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[getSerieVolDetails] Response:', res)),
    catchError(this.handleError)
  );
}
addVol(data: VolRequestDto): Observable<VolResponseDto> {
  const url = `${this.baseUrl}/add`; // remplace `/add` si ton endpoint est différent
  return this.http.post<VolResponseDto>(url, data, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[addVol] Response:', res)),
    catchError(this.handleError)
  );
}
updateVol(id: number, vol: any): Observable<VolResponseDto> {
  const url = `${this.baseUrl}/UpdateSimpleVol/${id}`;
  
  return this.http.put<VolResponseDto>(url, vol, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[updateVol] Response:', res)),
    catchError(this.handleError)
  );
}
mettreAJourStatutVol(id: number, statut: SatutVolDTO): Observable<VolResponseDto> {
  const url = `${this.baseUrl}/statutVol/${id}`;
  const params = new HttpParams().set('statut', statut);

  return this.http.put<VolResponseDto>(url, null, {
    params,
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(res => console.log('[mettreAJourStatutVol] Response:', res)),
    catchError(this.handleError)
  );
}
deleteVol(id: number): Observable<void> {
  const url = `${this.baseUrl}/deleteSimple/${id}`;
  return this.http.delete<void>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(() => console.log(`[deleteVol] Vol supprimé avec id=${id}`)),
    catchError(this.handleError)
  );
}
sendMvtMessage(dto: { message: string }): Observable<any> {
  const url = `${this.baseUrl}/import-mvt`; // adapte selon ton endpoint
  return this.http.post(url, dto, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  });
}

    private handleError(error: any): Observable<never> {
    console.error('[SerieVolService] Error:', error);
    return throwError(() => new Error(error?.message || 'Erreur inconnue'));
  }
}
