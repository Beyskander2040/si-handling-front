import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface ClasseVoyageDto {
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

export interface CompagnieWithClassesDto {
  compagnieId: number;
  compagnieNom: string;
  compagnieLogo: string;
  compagnieCodeIata: string;
  classes: ClasseVoyageDto[];
}
export interface ClasseVoyage {
  nom: string;
  compagnieId: number;
  accesAutorise: boolean;
  dureeMaxMinutes?: number;
  maxInvites?: number;
  tarif?: number; 
}
@Injectable({
  providedIn: 'root'
})
export class ClasseVoyageService {
       private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
                private baseUrl = `${environment.apiUrl}/ClasseVoyage`;  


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
//afficher les classes de voyages pour tous les compagnies 
  getAllCompagniesWithClasses(): Observable<CompagnieWithClassesDto[]> {
    const url = `${this.baseUrl}/compagnies-classes`;
    return this.http.get<CompagnieWithClassesDto[]>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(response => console.log('[getAllCompagniesWithClasses] Response:', response)),
      catchError(this.handleError)
    );
  }
getClasseVoyageById(id: number): Observable<ClasseVoyageDto> {
  const url = `${this.baseUrl}/classeVoyage/${id}`;
  return this.http.get<ClasseVoyageDto>(url, {
    headers: this.getAuthHeaders(),
    withCredentials: true
  }).pipe(
    tap(response => console.log('[getClasseVoyageById] Response:', response)),
    catchError(this.handleError)
  );
}
createClasseVoyage(classe: ClasseVoyage): Observable<ClasseVoyage> {
  return this.http.post<ClasseVoyage>(
    `${this.baseUrl}/creerClasseVoyage`,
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



 getClassesByCompagnie(compagnieId: number): Observable<ClasseVoyageDto[]> {
    const url = `${this.baseUrl}/autorisees/${compagnieId}`;

    return this.http.get<ClasseVoyageDto[]>(url, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
    tap(response => console.log('[createClasseVoyage] Created:', response)),
    catchError(this.handleError)
  );
    ;
  }

updateClasseVoyage(id: number, classe: ClasseVoyage): Observable<ClasseVoyage> {
  return this.http.put<ClasseVoyage>(
    `${this.baseUrl}/${id}`,  // correspond à /api/classes-voyage/{id}
    classe,
    {
      headers: this.getAuthHeaders().set('Content-Type', 'application/json'),
      withCredentials: true
    }
  ).pipe(
    tap(response => console.log('[updateClasseVoyage] Updated:', response)),
    catchError(this.handleError)
  );
}


deleteClasseVoyage(id: number): Observable<void> {
  return this.http.delete<void>(
    `${this.baseUrl}/${id}`,  // correspond à /api/classes-voyage/{id}
    {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }
  ).pipe(
    tap(() => console.log(`[deleteClasseVoyage] Deleted id=${id}`)),
    catchError(this.handleError)
  );
}












  private handleError(error: any) {
    console.error('API error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }
}
