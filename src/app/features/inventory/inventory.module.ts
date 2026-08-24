import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { RoleGuard } from '../../core/guards/role.guard';
import { ProductsComponent } from './products/products.component';
import { CategoriesComponent } from './categories/categories.component';
import { SuppliersComponent } from './suppliers/suppliers.component';
import { PurchasersComponent } from './purchasers/purchasers.component';

const routes: Routes = [
  { path: 'products',   component: ProductsComponent },
  { path: 'categories', component: CategoriesComponent, canActivate: [RoleGuard], data: { requiredRole: 'Admin' } },
  { path: 'suppliers',  component: SuppliersComponent,  canActivate: [RoleGuard], data: { requiredRole: 'Admin' } },
  { path: 'purchasers', component: PurchasersComponent },
  { path: '', redirectTo: 'products', pathMatch: 'full' },
];

@NgModule({
  declarations: [ProductsComponent, CategoriesComponent, SuppliersComponent, PurchasersComponent],
  imports: [
    CommonModule, ReactiveFormsModule,
    RouterModule.forChild(routes),
    MatTableModule, MatButtonModule, MatIconModule,
    MatInputModule, MatCardModule, MatDialogModule,
    MatSelectModule, MatPaginatorModule,
  ],
})
export class InventoryModule {}
