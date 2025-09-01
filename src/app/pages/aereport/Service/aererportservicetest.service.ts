import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface AeroportDTO {
  id: number|null;
  nom: string;
  codeIATA?: string;
  ville: string;
  pays: string;
  terminaux: TerminalDTO[];
}
export interface TerminalDTO {
  id: number | null;
  nom: string;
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
export class AererportservicetestService {
    //  private baseUrl = 'http://localhost:8222/api/aereport';
       private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
       private baseUrl = `${environment.apiUrl}/aereport`;  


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

    getAllAeroports(): Observable<AeroportDTO[]> {
    const url = `${this.baseUrl}/all`;
    return this.http.get<AeroportDTO[]>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAllAeroports] Response:', response)),
      catchError(this.handleError)
    );
  }
  getAeroportById(id: number| null): Observable<AeroportDTO> {
    const url = `${this.baseUrl}/GetById/${id}`;
    return this.http.get<AeroportDTO>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAeroportById] Response:', response)),
      catchError(this.handleError)
    );
  }
    createAeroport(aeroport: AeroportDTO): Observable<AeroportDTO> {
    const url = `${this.baseUrl}/add`;
    return this.http.post<AeroportDTO>(url, aeroport, {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[createAeroport] Created:', response)),
      catchError(this.handleError)
    );
  }
    updateAeroport(id: number|null , aeroport: AeroportDTO): Observable<AeroportDTO> {
    const url = `${this.baseUrl}/update/${id}`;
    return this.http.put<AeroportDTO>(url, aeroport, {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[updateAeroport] Updated:', response)),
      catchError(this.handleError)
    );
  }

  deleteAeroport(id: number|null): Observable<void> {
    const url = `${this.baseUrl}/delete/${id}`;
    return this.http.delete<void>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(() => console.log('[deleteAeroport] Deleted aeroport with id:', id)),
      catchError(this.handleError)
    );
  }
  
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('[AeroportService] API Error:', error);
    return throwError(() => ({
      status: error.status,
      message: error.error?.message || error.message
    }));
  }
}
