import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from "@angular/core";
import { Observable, tap, catchError, throwError } from "rxjs";
import { environment } from "src/environments/environment";

export interface CarteFidiliteDto {
  id: number;
  nom: string;
  compagnieId: number;
  compagnieNom: string;
  compagnielogo: string;
  compagniecodeIata: string;
  accesAutorise: boolean;
  maxInvites?: number;
  dureeMaxMinutes?: number;
  tarif?:number;
}

export interface CompagnieWithCartesDto {
  compagnieId: number;
  compagnieNom: string;
  compagnieLogo: string;
  compagnieCodeIata: string;
  cartes: CarteFidiliteDto[];

}
export interface CarteFidilite {
  nom: string;
  compagnieId: number;
  accesAutorise: boolean;
  dureeMaxMinutes?: number;
  maxInvites?: number;
  tarif?:number;

}
@Injectable({
  providedIn: 'root'
})
export class CarteFidiliteService {
       private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
                private baseUrl = `${environment.apiUrl}/carteFidelite`;  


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
//afficher les cartes pour tous les compagnies 
  getAllCompagniesWithCartes(): Observable<CompagnieWithCartesDto[]> {
    const url = `${this.baseUrl}/carte-cartes`;
    return this.http.get<CompagnieWithCartesDto[]>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAllCompagniesWithClasses] Response:', response)),
      catchError(this.handleError)
    );
  }
   getCartesByCompagnie(compagnieId: number): Observable<CarteFidiliteDto[]> {
      const url = `${this.baseUrl}/compagnie/${compagnieId}`;
  
      return this.http.get<CarteFidiliteDto[]>(url, {
        headers: this.getAuthHeaders(),
        withCredentials: true
      }).pipe(
      tap(response => console.log('[createClasseVoyage] Created:', response)),
      catchError(this.handleError)
    );
      ;
    }

deleteCarteFidilite(id: number): Observable<void> {
  return this.http.delete<void>(
    `${this.baseUrl}/${id}`,  
    {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }
  ).pipe(
    tap(() => console.log(`[deleteClasseVoyage] Deleted id=${id}`)),
    catchError(this.handleError)
  );
}
geCarteFidiliteById(id: number): Observable<CarteFidiliteDto> {
  const url = `${this.baseUrl}/cartefidilite/${id}`;
  return this.http.get<CarteFidiliteDto>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(response => console.log('[getCarteFidiliteById] Response:', response)),
    catchError(this.handleError)
  );
}


createCartedefidilite(classe: CarteFidilite): Observable<CarteFidilite> {
  return this.http.post<CarteFidilite>(
    `${this.baseUrl}/creerCarteFidilite`,
    classe,
    {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[createClasseVoyage] Created:', response)),
    catchError(this.handleError)
  );
}

updateCartedefidilite(id: number, carte: CarteFidilite): Observable<CarteFidilite> {
  return this.http.put<CarteFidilite>(
    `${this.baseUrl}/${id}`,  
    carte,
    {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[updateClasseVoyage] Updated:', response)),
    catchError(this.handleError)
  );
}

  private handleError(error: any) {
    console.error('API error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }
}
