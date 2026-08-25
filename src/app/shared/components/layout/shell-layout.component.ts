import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser, selectPlanExpiryWarning } from '../../../store/auth/auth.selectors';
import { selectTheme, selectIsOrganisation } from '../../../store/tenant/tenant.store';
import { logout } from '../../../store/auth/auth.actions';
import { UserContext, TenantTheme } from '../../../core/models/app.models';
import { TenantConfigService } from '../../../core/config/tenant-config.service';

interface NavItem { label: string; route: string; icon: string; requiredRole?: string; }

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',    route: '/app/dashboard',              icon: 'dashboard' },
  { label: 'Inventory',    route: '/app/inventory/products',     icon: 'inventory_2' },
  { label: 'Orders',       route: '/app/orders',                 icon: 'receipt_long' },
  { label: 'Expenditure',  route: '/app/expenditure',            icon: 'payments',      requiredRole: 'Admin' },
  { label: 'Reports',      route: '/app/reporting',              icon: 'bar_chart',     requiredRole: 'Manager' },
  { label: 'Members',      route: '/app/member/users',           icon: 'group',         requiredRole: 'Admin' },
  { label: 'Plans',        route: '/app/member/plans',           icon: 'workspace_premium' },
];

const ROLE_LEVEL: Record<string, number> = { SuperAdmin: 4, Admin: 3, Manager: 2, Employee: 1 };

@Component({
  selector: 'app-shell-layout',
  templateUrl: './shell-layout.component.html',
  standalone: false,
})
export class ShellLayoutComponent implements OnInit {
  user$!: Observable<UserContext | null>;
  theme$!: Observable<TenantTheme | null>;
  isOrg$!: Observable<boolean>;
  planWarning$!: Observable<boolean>;
  navItems: NavItem[] = [];

  constructor(private store: Store, private tenantConfig: TenantConfigService) {}

  ngOnInit(): void {
    this.tenantConfig.loadTheme();
    this.user$ = this.store.select(selectUser);
    this.theme$ = this.store.select(selectTheme);
    this.isOrg$ = this.store.select(selectIsOrganisation);
    this.planWarning$ = this.store.select(selectPlanExpiryWarning);

    this.store.select(selectUser).subscribe(user => {
      const level = ROLE_LEVEL[user?.roleName ?? 'Employee'] ?? 1;
      this.navItems = NAV_ITEMS.filter(item =>
        !item.requiredRole || level >= (ROLE_LEVEL[item.requiredRole] ?? 1)
      );
    });
  }

  signOut(): void { this.store.dispatch(logout()); }
}
