import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ExpenditureComponent } from './expenditure.component';

@NgModule({
  declarations: [ExpenditureComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: ExpenditureComponent }]),
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
  ],
})
export class ExpenditureModule {}
