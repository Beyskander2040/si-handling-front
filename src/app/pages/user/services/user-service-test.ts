import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IProfile } from '../../profile/services/profile-service';

export interface DataTablesResponse {
    draw?: number;
    recordsTotal: number;
    recordsFiltered: number;
    data: any[];
}

export interface IUserModel {
    avatar?: null | string;
    createdAt?: string;
    email: string;
    email_verified_at?: string;
    id: number;
    last_login_at?: null | string;
    last_login_ip?: null | string;
    name?: string;
    profile_photo_path?: null | string;
    updated_at?: string;
    password?: string;
    repeatPassword?: string;
    profile: IProfile | null;
    // roles?: IRoleModel[];
    role?: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserServiceTest {

    private apiUrl = 'http://localhost:8080/api/users';
    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
    
    // private apiUrl = 'http://127.0.0.1:8000/api/v1/users';

    constructor(private http: HttpClient) { }

    getUsers(dataTablesParameters: any): Observable<DataTablesResponse> {
      const url = `${this.apiUrl}/all`;
      // console.log('[getUsers] Sending request to:', url);
    
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      const authData = lsValue ? JSON.parse(lsValue) : null;
    
      if (!authData?.authToken) {
        // console.error('[getUsers] No auth token found in localStorage');
        throw new Error('Authentication token is missing');
      }
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
    
      // console.log('[getUsers] Using headers:', headers);
    
      return this.http.post<DataTablesResponse>(url, dataTablesParameters,  { headers, withCredentials: true }).pipe(
        tap((response) => {
          // console.log('[getUsers] Response received:', response);
        }),
        catchError((error) => {
          // console.error('[getUsers] Error occurred:', error);
          throw error;
        })
      );
    }
    getUser(id: number): Observable<IUserModel> {
      const url = `${this.apiUrl}/userbyid/${id}`;
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      // console.log(`[getUser] URL: ${url}`);
      // console.log(`[getUser] Retrieved localStorage value:`, lsValue);
    
      const authData = lsValue ? JSON.parse(lsValue) : null;
    
      if (!authData?.authToken) {
        // console.error('[getUser] No auth token found in localStorage');
        throw new Error('Authentication token is missing');
      }
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
    
      // console.log(`[getUser] Using token: ${authData.authToken}`);
      // console.log(`[getUser] Headers:`, headers);
      
      return this.http.get<IUserModel>(url, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[getUser] Response received:', response)),
        catchError(error => {
          console.error('[getUser] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }
    

    createUser(user: IUserModel): Observable<IUserModel> {
      const url = `${this.apiUrl}/add`;

      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      const authData = lsValue ? JSON.parse(lsValue) : null;
    
      if (!authData?.authToken) {
        // console.error('[createUser] No auth token found in localStorage');
        throw new Error('Authentication token is missing');
      }
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
      const [firstname, ...rest] = user.name ? user.name.split(' ') : [''];
      const lastname = rest.join(' ');
    
      const payload = {
        ...user,
        firstname,
        lastname,
      };
    
      delete payload.name; 
    
      // console.log('[createUser] Sending user:', user);
      // console.log('[createUser] Using token:', authData.authToken);
    
      return this.http.post<IUserModel>(url, payload, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[createUser] Response received:', response)),
        catchError(error => {
          console.error('[createUser] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }
    

    updateUser(id: number, user: IUserModel): Observable<IUserModel> {
      const url = `${this.apiUrl}/update/${id}`;
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      const authData = lsValue ? JSON.parse(lsValue) : null;
      if (!authData?.authToken) {
        throw new Error('Authentication token is missing');
      }
      const headers = new HttpHeaders({
        Authorization: `Bearer ${authData.authToken}`,
      });
      const [firstname, ...rest] = user.name ? user.name.split(' ') : [''];
      const lastname = rest.join(' ');
    
      const payload = {
        ...user,
        firstname,
        lastname,
      };   
      delete payload.name; 
      return this.http.put<IUserModel>(url, payload, { headers, withCredentials: true }).pipe(
        tap(response => console.log('[updateUser] Response received:', response)),
        catchError(error => {
          console.error('[updateUser] Error occurred:', error);
          return throwError(() => error);
        })
      );
    }
    
    
    deleteUser(id: number): Observable<void> {
      const url = `${this.apiUrl}/delete/${id}`;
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

  blockUser(id: number): Observable<any> {
    const lsValue = localStorage.getItem(this.authLocalStorageToken);
    const authData = lsValue ? JSON.parse(lsValue) : null;
  
    if (!authData?.authToken) {
      throw new Error('Authentication token is missing');
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${authData.authToken}`
    });
    const url = `${this.apiUrl}/block/${id}`;
    return this.http.put(url, {}, { headers, withCredentials: true });
  }

toggleBlockUser(id: number): Observable<any> {
  const lsValue = localStorage.getItem(this.authLocalStorageToken);
  const authData = lsValue ? JSON.parse(lsValue) : null;

  if (!authData?.authToken) {
    throw new Error('Authentication token is missing');
  }

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${authData.authToken}`
  });

  const url = `${this.apiUrl}/${id}/toggle-block`;

  return this.http.put(url, {}, { headers, withCredentials: true });
}

}