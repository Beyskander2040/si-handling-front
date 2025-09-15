  import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, finalize, map, Observable, of, Subscription, switchMap, tap, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserModel } from '../../models/user.model';
import { environment } from '../../../../../environments/environment';
import { AuthModel } from '../../models/auth.model';

import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

const API_USERS_URL = `${environment.apiUrl}`;  
export type UserType = UserModel | undefined;


@Injectable({
  providedIn: 'root',
})
export class AuthHTTPService {


private pendingEmail: string = '';
private pendingPassword: string = '';
//    currentUser$: Observable<UserType>;
//    isLoading$: Observable<boolean>;
//    currentUserSubject: BehaviorSubject<UserType>;
//    isLoadingSubject: BehaviorSubject<boolean>;
//  private unsubscribe: Subscription[] = [];
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

  // get currentUserValue(): UserType {
  //   return this.currentUserSubject.value;
  // }
  // set currentUserValue(user: UserType) {
  //   this.currentUserSubject.next(user);
  // }
  constructor(private http: HttpClient, private router: Router) {    
//  this.isLoadingSubject = new BehaviorSubject<boolean>(false);
//     this.currentUserSubject = new BehaviorSubject<UserType>(undefined);
//     this.currentUser$ = this.currentUserSubject.asObservable();
//     this.isLoading$ = this.isLoadingSubject.asObservable();
//      const subscr = this.getUserByToken1().subscribe();
//      this.unsubscribe.push(subscr);    
//      const auth = this.getAuthFromLocalStorage();
//   if (auth && auth.authToken) {
//   this.getUserByToken(auth.authToken).subscribe((user) => {
//     if (user) {
//       this.currentUserSubject.next(user);
//     }
//   });
//   }
}
  


// Inside AuthHTTPService

  private setAuthFromLocalStorage(auth: AuthModel): boolean {
    // store auth authToken/refreshToken/epiresIn in local storage to keep user logged in between page refreshes
    if (auth && auth.authToken) {
      localStorage.setItem(this.authLocalStorageToken, JSON.stringify(auth));
      return true;
    }
    return false;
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
 getRoles(): string[] {
   const auth = this.getAuthFromLocalStorage();
   if (auth && auth.authToken) {
     console.log('🔑 Token JWT récupéré du localStorage:', auth.authToken);
 
     const decoded: any = jwtDecode(auth.authToken);
     console.log('📜 Payload décodé du JWT:', decoded);
 
     const roles = decoded.roles || [];
     console.log('✅ Rôles extraits du JWT:', roles);
 
     return roles;
   }
   console.warn('⚠️ Aucun token trouvé dans le localStorage');
   return [];
 }
 
 hasRole(role: string): boolean {
   const roles = this.getRoles();
   const has = roles.includes(role);
 
   console.log(`🔎 Vérification du rôle "${role}":`, has ? '✔️ trouvé' : '❌ non trouvé');
   return has;}

}
