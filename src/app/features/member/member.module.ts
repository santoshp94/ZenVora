import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RoleGuard } from '../../core/guards/role.guard';
import { UsersComponent } from './users/users.component';
import { RolesComponent } from './roles/roles.component';
import { PlansComponent } from './plans/plans.component';

const routes: Routes = [
  { path: 'users', component: UsersComponent, canActivate: [RoleGuard], data: { requiredRole: 'Admin' } },
  { path: 'roles', component: RolesComponent, canActivate: [RoleGuard], data: { requiredRole: 'Admin' } },
  { path: 'plans', component: PlansComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
];

@NgModule({
  declarations: [UsersComponent, RolesComponent, PlansComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
  ],
})
export class MemberModule {}
