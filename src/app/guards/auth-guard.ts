import { Injectable, inject } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router
} from '@angular/router';

import { Auth } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private auth= inject(Auth);
  private router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    const perfilNecessario = route.data['perfil'] as 'admin' | 'user' | undefined;
    if (perfilNecessario && !this.auth.temPerfil(perfilNecessario)) {
      this.router.navigate(['/consultores']);
      return false;
    }

    return true;
  }
}
