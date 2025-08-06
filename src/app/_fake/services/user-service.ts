import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, tap } from 'rxjs';
import { IRoleModel } from './role.service';
import { environment } from 'src/environments/environment';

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
    roles?: IRoleModel[];
    role?: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private apiUrl = 'http://localhost:8222/api/users';
    private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
    
    // private apiUrl = 'http://127.0.0.1:8000/api/v1/users';

    constructor(private http: HttpClient) { }

    getUsers(dataTablesParameters: any): Observable<DataTablesResponse> {
        const url = `${this.apiUrl}/all`;
        console.log('[getUsers] Sending request to:', url);

        let lsValue = localStorage.getItem(this.authLocalStorageToken);
        let authData = JSON.parse(lsValue!);      
        let headers = new HttpHeaders({
              'Authorization': 'Bearer '+authData.authToken,
            });
        console.log(headers)
        return this.http.post<DataTablesResponse>(url, dataTablesParameters, {headers: new HttpHeaders({
            'Authorization': 'Bearer 1234567890' }) }).pipe(
          tap((response) => {
            console.log('[getUsers] Response received:', response);
          }),
          catchError((error) => {
            console.error('[getUsers] Error occurred:', error);
            // this.showErrorAlert('There was an issue retrieving the user data.');
            throw error;
          })
        );
      }
      getUser(id: number): Observable<IUserModel> {
        const url = `${this.apiUrl}/userbyid/${id}`;
        const lsValue = localStorage.getItem(this.authLocalStorageToken);
        const authData = JSON.parse(lsValue!);
        console.log("getuser",authData)
        const headers = new HttpHeaders({
          'Authorization': 'Bearer ' + authData.authToken
        });
      console.log("getuser",headers)
        return this.http.get<IUserModel>(url, { headers });
      }
    createUser(user: IUserModel): Observable<IUserModel> {
        return this.http.post<IUserModel>(this.apiUrl, user);
    }

    updateUser(id: number, user: IUserModel): Observable<IUserModel> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.put<IUserModel>(url, user);
    }

    deleteUser(id: number): Observable<void> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.delete<void>(url);
    }
}