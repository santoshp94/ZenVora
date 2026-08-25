import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { ShellLayoutComponent } from './shared/components/layout/shell-layout.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/landing/landing.module').then(m => m.LandingModule),
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule),
  },
  {
    path: 'app',
    component: ShellLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard',   loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule) },
      { path: 'inventory',   loadChildren: () => import('./features/inventory/inventory.module').then(m => m.InventoryModule) },
      { path: 'orders',      loadChildren: () => import('./features/orders/orders.module').then(m => m.OrdersModule) },
      { path: 'expenditure', loadChildren: () => import('./features/expenditure/expenditure.module').then(m => m.ExpenditureModule) },
      { path: 'reporting',   loadChildren: () => import('./features/reporting/reporting.module').then(m => m.ReportingModule) },
      { path: 'member',      loadChildren: () => import('./features/member/member.module').then(m => m.MemberModule) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
