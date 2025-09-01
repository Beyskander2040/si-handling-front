import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


export interface IRole {
    id: number;
    name: string;
    code : string;
    libelle:string;

  }
 export interface CreateProfileDTO {
  id: number;
  codeProfil: string;
  nom: string;
  etat: string;
  created_at: string;
  roleCodes: string[];
}

export interface IProfile {
    id: number;
    codeProfil: string;
    nom: string;
    etat: string;
    roleCodes: IRole[];
    created_at: string;
  }
  export interface DataTablesResponse {
    data: IProfile[];
    draw: number;
    recordsFiltered: number;
    recordsTotal: number;
  }

@Injectable({
    providedIn: 'root'
})
export class ProfileService{
    // private baseUrl = 'http://localhost:8222/api/profiles';
    // private baseUrl1 = 'http://localhost:8222/api/roles';

    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
         private baseUrl = `${environment.apiUrl}/profiles`;  
         private baseUrl1 = `${environment.apiUrl}/roles`;  



    constructor(private http: HttpClient) {}

    getAllProfiles(): Observable<IProfile[]> {
        const url = `${this.baseUrl}/allProfile`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = lsValue ? JSON.parse(lsValue) : null;
        if (!authData?.authToken) {
            // console.error('[getUser] No auth token found in localStorage');
            throw new Error('Authentication token is missing');
          }
          const headers = new HttpHeaders({
            Authorization: `Bearer ${authData.authToken}`,
          });


       return this.http.get<IProfile[]>(url, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[getAllProfiles] Response received:', response)),
        catchError(error => {
          console.error('[getAllProfiles] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }

    updateProfile(id: number, profile: CreateProfileDTO): Observable<IProfile> {
        const url = `${this.baseUrl}/updateProfile/${id}`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = lsValue ? JSON.parse(lsValue) : null;
      
        if (!authData?.authToken) {
          throw new Error('Authentication token is missing');
        }
      
        const headers = new HttpHeaders({
          Authorization: `Bearer ${authData.authToken}`,
        });
      
        return this.http.put<IProfile>(url, profile, { headers, withCredentials: true }).pipe(
          tap(response => console.log('[updateProfile] Response received:', response)),
          catchError(error => {
            console.error('[updateProfile] Error occurred:', error);
            return throwError(() => error);
          })
        );
      }
      
      getProfileById(id: number): Observable<IProfile> {
        const url = `${this.baseUrl}/getProfile/${id}`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = lsValue ? JSON.parse(lsValue) : null;
      
        if (!authData?.authToken) {
          throw new Error('Authentication token is missing');
        }
      
        const headers = new HttpHeaders({
          Authorization: `Bearer ${authData.authToken}`,
        });
      
        return this.http.get<IProfile>(url, { headers, withCredentials: true }).pipe(
          tap(response => console.log('[getProfileById] Response received:', response)),
          catchError(error => {
            console.error('[getProfileById] Error occurred:', error);
            return throwError(() => error);
          })
        );
      }

      getAllRolles(): Observable<IRole[]> {
        const url = `${this.baseUrl1}/allRoles`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = lsValue ? JSON.parse(lsValue) : null;
      
        if (!authData?.authToken) {
          throw new Error('Authentication token is missing');
        }
      
        const headers = new HttpHeaders({
          Authorization: `Bearer ${authData.authToken}`,
        });
      
        return this.http.get<IRole[]>(url, { headers, withCredentials: true }).pipe(
          tap(response => console.log('[getAllRoles] Response received:', response)),
          catchError(error => {
            console.error('[getAllRoles] Error occurred:', error);
            return throwError(() => error);
          })
        );
      }
      
 createProfile(profile: IProfile): Observable<IProfile> {
      const url = `${this.baseUrl}/create`;

      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      const authData = lsValue ? JSON.parse(lsValue) : null;
    
      if (!authData?.authToken) {
        // console.error('[createUser] No auth token found in localStorage');
        throw new Error('Authentication token is missing');
      }
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
    
    
      // console.log('[createUser] Sending user:', user);
      // console.log('[createUser] Using token:', authData.authToken);
    
      return this.http.post<IProfile>(url, profile, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[createUser] Response received:', response)),
        catchError(error => {
          console.error('[createUser] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }


     deleteUser(id: number): Observable<void> {
      const url = `${this.baseUrl}/DeleteProfile/${id}`;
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

      }


