import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface InvitationDto {
  id: number;
  code: string;
  nomInvite: string;
  emailInvite: string;
  categorie: Categorie;
  dateGeneration: string;
  dateExpiration: string;
  utilisee: boolean;
}
export enum Categorie {
  PERSONNEL = 'PERSONNEL',
  INSTITUTIONNEL = 'INSTITUTIONNEL',
  PARTENAIRE = 'PARTENAIRE'
}

@Injectable({
  providedIn: 'root'
})
export class InvitationServiceService {
    private baseUrl = 'http://localhost:8222/api/invitations'; // adapte selon ton backend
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
 getAllConventions(): Observable<InvitationDto[]> {
    return this.http.get<InvitationDto[]>(`${this.baseUrl}/all`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[getAllConventions] Response:', res)),
      catchError(this.handleError)
    );
  }



 createConvention(invitation: Partial<InvitationDto>): Observable<InvitationDto> {
    return this.http.post<InvitationDto>(`${this.baseUrl}/AjouterInvitation`, invitation, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[createConvention] Created:', res)),
      catchError(this.handleError)
    );
  }
updateConvention(id: number, invitation: InvitationDto): Observable<InvitationDto> {
  return this.http.put<InvitationDto>(
    `${this.baseUrl}/Update/${id}`,  // correspond à /api/classes-voyage/{id}
    invitation,
    {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[updateClasseVoyage] Updated:', response)),
    catchError(this.handleError)
  );
}
  deleteINVITATION(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(() => console.log(`[deleteConvention] Deleted convention with id: ${id}`)),
      catchError(this.handleError)
    );
  }
  getInvitationById(id: number): Observable<InvitationDto> {
    const url = `${this.baseUrl}/GetById/${id}`;
    return this.http.get<InvitationDto>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getconventionById] Response:', response)),
      catchError(this.handleError)
    );
  }



   private handleError(error: any) {
      console.error('API Error:', error);
      return throwError(() => new Error(error.message || 'Server Error'));
    }
}
