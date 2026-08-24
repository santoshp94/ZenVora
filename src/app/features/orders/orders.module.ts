import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { OrdersComponent } from './orders.component';

@NgModule({
  declarations: [OrdersComponent],
  imports: [
    CommonModule, ReactiveFormsModule,
    RouterModule.forChild([{ path: '', component: OrdersComponent }]),
    MatTableModule, MatButtonModule, MatIconModule,
    MatCardModule, MatInputModule, MatSelectModule,
    MatPaginatorModule, MatChipsModule,
  ],
})
export class OrdersModule {}
