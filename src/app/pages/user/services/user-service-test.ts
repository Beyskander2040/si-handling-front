import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthModel } from 'src/app/modules/auth/models/auth.model';

export interface DataTablesResponse {
  draw?: number;
  recordsTotal: number;
  recordsFiltered: number;
  data: any[];
}

export interface IUserModel {
  avatar?: null | string;
  created_at?: string;
  email: string;
  email_verified_at?: string;
  id: number;
  last_login_at?: null | string;
  last_login_ip?: null | string;
  name?: string;
  profile_photo_path?: null | string;
  updated_at?: string;
  password?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserServicesTest {

  private apiUrl = 'http://localhost:8222/api/users';
  // private apiUrl = 'http://127.0.0.1:8000/api/v1/users';

  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

  auth?: AuthModel;

  constructor(private http: HttpClient) { }
  getAuthHeaders(): HttpHeaders {
    this.auth = this.getAuthFromLocalStorage(); // adjust the key name if needed
    console.log(this.auth)
    let token = this.auth?.authToken;
    console.log(token)
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    console.log(headers)
    
    //if (token) {
    //headers = headers.set('Authorization', `Bearer ${token}`);
    //}
    //console.log(headers)
    return headers;
  }

  getUsers(params: any): Observable<any> {
    this.auth = this.getAuthFromLocalStorage(); // adjust the key name if needed
    let token = this.auth?.authToken;
    console.log(token)
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer '+token
    });
    const url = this.apiUrl + '/all';

    console.log('[getUsers] Sending request to:', url);
    console.log('[getUsers] Headers:', headers);

    return this.http.post<any>(url, params, { headers: this.getAuthHeaders() }).pipe(
      catchError((err) => {
        console.error('error loading users', err);
        return [];
      }),
    );
  }

private getAuthFromLocalStorage(): AuthModel | undefined {
    try {
        
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      if (!lsValue) {
        return undefined;
      }

      const authData = JSON.parse(lsValue);
      return authData;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }
}