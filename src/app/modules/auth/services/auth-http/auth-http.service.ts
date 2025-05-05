  import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserModel } from '../../models/user.model';
import { environment } from '../../../../../environments/environment';
import { AuthModel } from '../../models/auth.model';
import jwt_decode from 'jwt-decode';

const API_USERS_URL = `${environment.apiUrl}`;  
export type UserType = UserModel | undefined;


@Injectable({
  providedIn: 'root',
})
export class AuthHTTPService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<AuthModel>(`${API_USERS_URL}/auth/login`, {
      email,
      password,
    }).pipe(
      catchError((err) => {
        // Log error to console
        console.error('Login error', err);
  
        // Return an observable error, so it can be handled downstream
        return throwError(() => new Error(err?.error?.message || 'Une erreur est survenue'));
      })
    );
  }
  // CREATE =>  POST: add a new user to the server
  createUser(user: UserModel): Observable<UserModel> {
    return this.http.post<UserModel>(API_USERS_URL, user);
  }

  // Your server should check email => If email exists send link to the user and return true | If email doesn't exist return false
  forgotPassword(email: string): Observable<boolean> {
    return this.http.post<boolean>(`${API_USERS_URL}/auth/forgot`, {
      email,
    }); 
  }
resetPassword(token: string, newPassword: string): Observable<any> {
  return this.http.post(`${API_USERS_URL}/auth/reset`, {
    token,
    newPassword
  });
}
  getUserByToken(token: string): Observable<UserModel> {
    const httpHeaders = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    console.log('header getuserbytoken',httpHeaders)
    return this.http.get<UserModel>(`${API_USERS_URL}/auth/me`, {
      headers: httpHeaders,
    });
  }
}
