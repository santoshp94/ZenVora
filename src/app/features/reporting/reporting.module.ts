import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ReportingComponent } from './reporting.component';

@NgModule({
  declarations: [ReportingComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: ReportingComponent }]),
    MatCardModule, MatButtonModule,
  ],
})
export class ReportingModule {}
