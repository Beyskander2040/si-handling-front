import { Injectable, OnDestroy } from '@angular/core';
import { Observable, BehaviorSubject, of, Subscription, throwError } from 'rxjs';
import { map, catchError, switchMap, finalize, tap } from 'rxjs/operators';
import { UserModel } from '../models/user.model';
import { AuthModel } from '../models/auth.model';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { AuthHTTPService } from './auth-http';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';

const API_USERS_URL = `${environment.apiUrl}`;  
export type UserType = UserModel | undefined;
@Injectable({
  providedIn: 'root',
})
export class AuthService implements OnDestroy {
  // private fields
  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;

  // public fields
  currentUser$: Observable<UserType>;
  isLoading$: Observable<boolean>;
  currentUserSubject: BehaviorSubject<UserType>;
  isLoadingSubject: BehaviorSubject<boolean>;

  errorMessage: string = ''; // Declare the errorMessage property here

  get currentUserValue(): UserType {
    return this.currentUserSubject.value;
  }

  set currentUserValue(user: UserType) {
    this.currentUserSubject.next(user);
  }

  constructor(
    private authHttpService: AuthHTTPService,
    private router: Router,
    private http: HttpClient
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.currentUserSubject = new BehaviorSubject<UserType>(undefined);
    this.currentUser$ = this.currentUserSubject.asObservable();
    this.isLoading$ = this.isLoadingSubject.asObservable();
     const subscr = this.getUserByToken().subscribe();
     this.unsubscribe.push(subscr);
  }
  private pendingEmail: string = '';
private pendingPassword: string = '';
  verifyOtp(otp: string): Observable<any> {
    return this.http.post(`${API_USERS_URL}/auth/verify-otp`, {
      email: this.pendingEmail,
      password: this.pendingPassword,
      otp: otp
    }).pipe(
      tap((res: any) => {
        if (res.authToken) {
          this.setAuthFromLocalStorage(res);
        }
      }),
      switchMap((res: any) => {
        return this.getUserByToken().pipe(
          tap(user => {
            this.currentUserSubject.next(user);
          }),
          map(() => true) // return success
        );
      }),
      // tap(() => {
      //   this.router.navigate(['/dashboard']); //navigate once
      // }),
      catchError(err => {
        console.error('OTP verification failed:', err);
        return throwError(() => err);
      })
    );
  }
setPendingLogin(email: string, password: string) {
  this.pendingEmail = email;
  this.pendingPassword = password;
}
 login(email: string, password: string): Observable<any> {
  this.isLoadingSubject.next(true);
  return this.authHttpService.login(email, password).pipe(
    tap((res) => {
      if (!res.authToken) {
        // OTP required
        this.setPendingLogin(email, password);
      } else {
        // Auth already successful (optional fallback)
        //  this.authHttpService.currentUserValue;
      }
    }),
    switchMap((res) => {
      // Only fetch user if token exists
      if (res.authToken) {
            console.log('aaa',res.authToken)

        return this.getUserByToken();
      } else {
        return of(null); 
      }
    }),
    catchError((err) => {
      this.errorMessage = err?.error?.message || 'Une erreur est survenue';
      return throwError(() => err);
    }),
    finalize(() => this.isLoadingSubject.next(false))
  );
}

  logout() {
    localStorage.removeItem(this.authLocalStorageToken);
    this.router.navigate(['/auth/login'], {
      queryParams: {},
    });
  }

  getUserByToken(): Observable<UserType> {
    const auth = this.getAuthFromLocalStorage();
    if (!auth || !auth.authToken) {
      return of(undefined);
    }

    this.isLoadingSubject.next(true);
    return this.authHttpService.getUserByToken(auth.authToken).pipe(
      map((user: UserType) => {
        if (user) {
          this.currentUserSubject.next(user);
        } else {
          this.logout();
        }
        return user;
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  // need create new user then login
  registration(user: UserModel): Observable<any> {
    this.isLoadingSubject.next(true);
    return this.authHttpService.createUser(user).pipe(
      map(() => {
        this.isLoadingSubject.next(false);
      }),
      switchMap(() => this.login(user.email, user.password)),
      catchError((err) => {
        console.error('err', err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  forgotPassword(email: string): Observable<boolean> {
    this.isLoadingSubject.next(true);
    return this.authHttpService
      .forgotPassword(email)
      .pipe(finalize(() => this.isLoadingSubject.next(false)));
  }

  // private methods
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

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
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
