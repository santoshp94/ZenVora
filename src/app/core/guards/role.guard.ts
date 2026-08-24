import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectUser } from '../../store/auth/auth.selectors';

const ROLE_HIERARCHY: Record<string, number> = {
  SuperAdmin: 4, Admin: 3, Manager: 2, Employee: 1,
};

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot) {
    const requiredRole: string = route.data['requiredRole'] ?? 'Employee';
    return this.store.select(selectUser).pipe(
      take(1),
      map(user => {
        if (!user) return this.router.createUrlTree(['/auth/login']);
        const userLevel = ROLE_HIERARCHY[user.roleName] ?? 0;
        const requiredLevel = ROLE_HIERARCHY[requiredRole] ?? 0;
        return userLevel >= requiredLevel || this.router.createUrlTree(['/dashboard']);
      }),
    );
  }
}
