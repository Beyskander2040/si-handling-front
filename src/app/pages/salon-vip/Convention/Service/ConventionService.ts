import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';


export interface ConditionAccesDto {
  typeCarte: string;
  classeVoyage: string;
  maxInvitationsParJour: number;
}
// DTO pour représenter la convention
export interface ConventionDto {
  id?: number;
  reference: string;
  organisation: string;
  dateDebut: string; // ou Date
  dateFin: string;   // ou Date
  active: boolean;
  conditionsAcces?: ConditionAccesDto[];
}




@Injectable({
  providedIn: 'root'
})
export class ConventionService {
  private baseUrl = 'http://localhost:8222/api/conventions'; // adapte selon ton backend
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

  constructor(private http: HttpClient) {}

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

  // Récupérer toutes les conventions
  getAllConventions(): Observable<ConventionDto[]> {
    return this.http.get<ConventionDto[]>(`${this.baseUrl}/all`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[getAllConventions] Response:', res)),
      catchError(this.handleError)
    );
  }

  // Créer une convention
   createConvention(convention: ConventionDto): Observable<ConventionDto> {
    return this.http.post<ConventionDto>(`${this.baseUrl}/add`, convention, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[createConvention] Created:', res)),
      catchError(this.handleError)
    );
  }

  // Activer / Désactiver une convention
  toggleConvention(id: number, active: boolean): Observable<void> {
    const url = `${this.baseUrl}/${id}/status`;
    return this.http.patch<void>(url, { active }, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(() => console.log(`[toggleConvention] Convention ${id} status changed to: ${active}`)),
      catchError(this.handleError)
    );
  }

   deleteConvention(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(() => console.log(`[deleteConvention] Deleted ID=${id}`)),
      catchError(this.handleError)
    );
  }
  getConventionById(id: number): Observable<ConventionDto> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.get<ConventionDto>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getconventionById] Response:', response)),
      catchError(this.handleError)
    );
  }
  updateConvention(id: number, convention: ConventionDto): Observable<ConventionDto> {
    return this.http.put<ConventionDto>(`${this.baseUrl}/${id}`, convention, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log(`[updateConvention] Updated ID=${id}:`, res)),
      catchError(this.handleError)
    );
  }









  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => new Error(error.message || 'Server Error'));
  }
}
