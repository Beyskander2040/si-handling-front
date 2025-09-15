import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const currentUser = this.authService.currentUserValue;

    if (!currentUser) {
      // pas connecté → redirection login
      this.authService.logout();
      return false;
    }

    // Récupérer le rôle attendu défini dans la route
    const expectedRoles: string[] = route.data['roles'];
    if (expectedRoles && expectedRoles.length > 0) {
      const hasRole = expectedRoles.some(role => this.authService.hasRole(role));
      if (!hasRole) {
        // rôle non autorisé → redirection vers page non autorisée
        this.router.navigate(['/unauthorized']);
        return false;
      }
    }

    // connecté et rôle OK
    return true;
  }
}
