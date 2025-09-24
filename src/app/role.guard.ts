import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const RoleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedRoles: string[] = route.data?.['roles'] || [];
  const userRoles = auth.getUserRoles();

  if (auth.isLoggedIn() && expectedRoles.some(r => userRoles.includes(r))) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};
