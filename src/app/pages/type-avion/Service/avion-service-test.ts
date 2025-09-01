import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, tap, catchError, throwError } from "rxjs";
import { environment } from "src/environments/environment";

export interface AvionDTO {
  id: number | null;
  codeType: string;
  constructeur: string;
  modele: string;
  capacitePassagers: number;
  capaciteFret: number;
  distanceMax: number;
  vitesseCroisiere: number;
  envergure: number;
  longueur: number;
  certificationIcao: string;
  moteurType: string;
  nombreMoteurs: number;
  statut: string;
  immatriculation:string;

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

export class AvionServiceTest {
  //  private baseUrl = 'http://localhost:8222/api/typeAvion';
     private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
          private baseUrl = `${environment.apiUrl}/typeAvion`;  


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

  getAllAvions(): Observable<AvionDTO[]> {
    const url = `${this.baseUrl}/all`;
    return this.http.get<AvionDTO[]>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAllAvions] Response:', response)),
      catchError(this.handleError)
    );
  }
  getAvionById(id: number): Observable<AvionDTO> {
    const url = `${this.baseUrl}/GetById/${id}`;
    return this.http.get<AvionDTO>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAvionById] Response:', response)),
      catchError(this.handleError)
    );
  }

    createAvion(avion: AvionDTO): Observable<AvionDTO> {
    const url = `${this.baseUrl}/add`;
    return this.http.post<AvionDTO>(url, avion, {
        headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
        withCredentials: true
      }).pipe(
        tap(response => console.log('[createAvion] Created:', response)),
        catchError(this.handleError)
      );
  }
updateAvion(id: number | null, avion: AvionDTO): Observable<AvionDTO> {
  const url = `${this.baseUrl}/update/${id}`;
  return this.http.put<AvionDTO>(url, avion, {
    headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
    withCredentials: true
  }).pipe(
    tap(response => console.log('[updateAvion] Updated:', response)),
    catchError(this.handleError)
  );
}

    deleteAvion(id: number): Observable<void> {
    const url = `${this.baseUrl}/delete/${id}`;
    return this.http.delete<void>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(() => console.log('[deleteAvion] Deleted avion with id:', id)),
      catchError(this.handleError)
    );
  }

  
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('[AvionService] API Error:', error);
    return throwError(() => ({
      status: error.status,
      message: error.error?.message || error.message
    }));
  }
}