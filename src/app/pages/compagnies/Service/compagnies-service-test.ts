import { environment } from "src/environments/environment";
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from "@angular/common/http";
import { catchError, Observable, tap, throwError } from "rxjs";


export interface DataTablesResponse {
    draw?: number;
    recordsTotal: number;
    recordsFiltered: number;
    data: any[];
}
export interface CompagnieAerienneDTO {
  id: number;
  nom: string;
  logo: string;
  codeIata: string;
  codeIcao: string;
  pays: string;
  type: string;
  adresseOperationnelle: string;
  statut: string;
 dateCreationSI: string | Date;  // ou Date selon usage
  remarques: string;
  contacts: ContactCleDTO[];
}
export interface ContactCleDTO {
  nom: string;
  fonction: string;
  email: string;
  telephone: string;
}

@Injectable({
    providedIn: 'root'
})
export class CompagniesServiceTest {
     private baseUrl = 'http://localhost:8222/api/compagnies';
     private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

    constructor(private http: HttpClient) { }

getAllCompagnies(): Observable<CompagnieAerienneDTO[]> {
    const url = `${this.baseUrl}/all`;
    const lsValue = localStorage.getItem(this.authLocalStorageToken);
    const authData = lsValue ? JSON.parse(lsValue) : null;
    if (!authData?.authToken) {
  // console.error('[getUser] No auth token found in localStorage');
     throw new Error('Authentication token is missing');}
       const headers = new HttpHeaders({
       Authorization: `Bearer ${authData.authToken}`,
                      });
    return this.http.get<CompagnieAerienneDTO[]>(url, { headers, withCredentials: true }).pipe(
     tap(response => console.log('[getAllProfiles] Response received:', response)),
    catchError(error => {
    console.error('[getAllProfiles] Error occurred:', error);
    return throwError(() => error);
     })
    );
} 
   getLogo(filename: string): Observable<Blob> {
  const url = `${this.baseUrl}/logos/${filename}`;

  const lsValue = localStorage.getItem(this.authLocalStorageToken);
  const authData = lsValue ? JSON.parse(lsValue) : null;

  if (!authData?.authToken) {
    throw new Error('Authentication token is missing');
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${authData.authToken}`
  });

  return this.http.get(url, {
    headers,
    responseType: 'blob',
    withCredentials: true
  });
}

getCompagnieById(id: number): Observable<CompagnieAerienneDTO> {
        const url = `${this.baseUrl}/getById/${id}`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = lsValue ? JSON.parse(lsValue) : null;
      
        if (!authData?.authToken) {
          throw new Error('Authentication token is missing');
        }
      
        const headers = new HttpHeaders({
          Authorization: `Bearer ${authData.authToken}`,
        });
      
        return this.http.get<CompagnieAerienneDTO>(url, { headers, withCredentials: true }).pipe(
          tap(response => console.log('[getProfileById] Response received:', response)),
          catchError(error => {
            console.error('[getProfileById] Error occurred:', error);
            return throwError(() => error);
          })
        );
      }
        
createCompagnie(compagnie: CompagnieAerienneDTO, logo: File): Observable<CompagnieAerienneDTO> {
  const url = `${this.baseUrl}/create`;
  const lsValue = localStorage.getItem(this.authLocalStorageToken);
  const authData = lsValue ? JSON.parse(lsValue) : null;
  if (!authData?.authToken) {
    return throwError(() => new Error('Authentication token is missing'));
  }
  const formData = new FormData();
  formData.append('compagnie', new Blob([JSON.stringify(compagnie)], {
    type: 'application/json'
  }));
  formData.append('logo', logo);
  return this.http.post<CompagnieAerienneDTO>(
    url,
    formData,
    {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${authData.authToken}`
      }),
   withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[createCompagnie] Success:', response)),
    catchError(this.handleError)
  );
}
        
updateCompagnie(compagnie: CompagnieAerienneDTO, logo: File): Observable<CompagnieAerienneDTO> {
  const url = `${this.baseUrl}/create`;
  const lsValue = localStorage.getItem(this.authLocalStorageToken);
  const authData = lsValue ? JSON.parse(lsValue) : null;
  if (!authData?.authToken) {
    return throwError(() => new Error('Authentication token is missing'));
  }
  const formData = new FormData();
  formData.append('compagnie', new Blob([JSON.stringify(compagnie)], {
    type: 'application/json'
  }));
  formData.append('logo', logo);
  return this.http.post<CompagnieAerienneDTO>(
    url,
    formData,
    {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${authData.authToken}`
      }),
   withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[createCompagnie] Success:', response)),
    catchError(this.handleError)
  );
 }

searchCompagnies(filters: any): Observable<CompagnieAerienneDTO[]> {
  const lsValue = localStorage.getItem(this.authLocalStorageToken);
  const authData = lsValue ? JSON.parse(lsValue) : null;
  
  if (!authData?.authToken) {
    throw new Error('Authentication token is missing');
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${authData.authToken}`,
  });

  let params = new HttpParams();
  Object.keys(filters).forEach(key => {
    if (filters[key]) params = params.set(key, filters[key]);
  });

  return this.http.get<CompagnieAerienneDTO[]>(
    `${this.baseUrl}/compagnies/search`, 
    { 
      headers, 
      params,
      withCredentials: true 
    }
  ).pipe(
    tap(response => console.log('[searchCompagnies] Response received:', response)),
    catchError(error => {
      console.error('[searchCompagnies] Error occurred:', error);
      return throwError(() => error);
    })
  );
}



     deleteUser(id: number): Observable<void> {
      const url = `${this.baseUrl}/delete/${id}`;
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      const authData = lsValue ? JSON.parse(lsValue) : null;
    
      if (!authData?.authToken) {
        // console.error('[updateUser] No auth token found in localStorage');
        throw new Error('Authentication token is missing');
      }

      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
  
      return this.http.delete<void>(url, { headers, withCredentials: true });
  }

private handleError(error: HttpErrorResponse): Observable<never> {
  console.error('[createCompagnie] API Error:', error);
  return throwError(() => ({
    status: error.status,
    message: error.error?.message || error.message
  }));
}
}