import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


export interface IProfile {
    id: number;
    codeProfil: string;
    nom: string;
    etat: string;
    roles: [];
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
    private baseUrl = 'http://localhost:8222/api/profiles';
    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

    constructor(private http: HttpClient) {}

    getAllProfiles(): Observable<DataTablesResponse> {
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


       return this.http.get<DataTablesResponse>(url, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[getAllProfiles] Response received:', response)),
        catchError(error => {
          console.error('[getAllProfiles] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }


      }


