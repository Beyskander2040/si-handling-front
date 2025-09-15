import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ValiderConventionService {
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
  validerInvitation(code: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/valider-convention`, null, {
      headers: this.getAuthHeaders(),
      params: { code },
      withCredentials: true,
      responseType: 'text' // pour récupérer directement le message du backend
    }).pipe(
      tap(res => console.log('[conventionservice] Invitation validated:', res)),
      catchError(err => {
        console.error('[conventionservice] Error validating invitation:', err);
        return throwError(() => err);
      })
    );
  }
}
