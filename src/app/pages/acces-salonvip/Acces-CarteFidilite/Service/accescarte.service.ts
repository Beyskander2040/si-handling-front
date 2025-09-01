import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface AccesCarteFideliteRequestDTO {
  nom: string;
  prenom: string;
  referenceVol: string;
  compagnieId: number;
  salonId: number;
  carteFideliteId: number;
  nombreInvites: number;
  invites?: InviteDTO[];
}
export interface InviteDTO {
  nom: string;
  prenom: string;
  email?: string;
}
@Injectable({
  providedIn: 'root'
})
export class AccescarteService {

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
  validerAccesCarte(request: AccesCarteFideliteRequestDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}/valider-carte`, request, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[validerAccesClasse] validated:', res)),
      catchError(this.handleError)
    );
  }

    private handleError(error: HttpErrorResponse) {
  let errorMsg = 'Une erreur est survenue';
  if (error.error && error.error.error) {
    errorMsg = error.error.error;  // backend {"error":"..."}
  }
  return throwError(() => new Error(errorMsg));
}
}
