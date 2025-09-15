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


export interface OrganisationDto {
  id?: number;
  nom: string;
  email: string;
  nombrePassagersAutorises: number;
  logo?: File | null; // le fichier logo
  logoUrl: string;   // URL du logo après upload
  code?: string;      // code généré par le backend
}

@Injectable({
  providedIn: 'root'
})
export class ConventionService {
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
                  private baseUrl = `${environment.apiUrl}/conventions`;  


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
  getAllOrganisations(): Observable<OrganisationDto[]> {
    return this.http.get<OrganisationDto[]>(`${this.baseUrl}/all`, {
      headers: this.getAuthHeaders()
    }).pipe(
      tap(res => console.log('[OrganisationService] Organisations fetched:', res)),
      catchError(err => {
        console.error('[OrganisationService] Error fetching organisations:', err);
        return throwError(() => err);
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

 createOrganisation(org: OrganisationDto): Observable<OrganisationDto> {
    const formData = new FormData();
    formData.append('nom', org.nom);
    formData.append('email', org.email);
    formData.append('quota', org.nombrePassagersAutorises.toString());
    if (org.logo) {
      formData.append('logo', org.logo);
    }

    return this.http.post<OrganisationDto>(`${this.baseUrl}/creerAvecLogo`, formData, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[OrganisationService] Organisation created:', res)),
      catchError(err => {
        console.error('[OrganisationService] Error creating organisation:', err);
        return throwError(() => err);
      })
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
getConventionById(id: number): Observable<OrganisationDto> {
    return this.http.get<OrganisationDto>(`${this.baseUrl}/${id}`, {
      headers: this.getAuthHeaders(),
      withCredentials: true
    }).pipe(
      tap(res => console.log('[getConventionById] Response:', res)),
      catchError(this.handleError)
    );
  }
   updateConvention(
    id: number,
    nom: string,
    email: string,
    quota: number,
    logoFile?: File
  ): Observable<OrganisationDto> {
    const formData = new FormData();
    formData.append('nom', nom);
    formData.append('email', email);
    formData.append('quota', quota.toString());
    if (logoFile) {
      formData.append('logoFile', logoFile, logoFile.name);
    }

    return this.http.put<OrganisationDto>(`${this.baseUrl}/${id}`, formData, {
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
