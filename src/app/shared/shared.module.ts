import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ShellLayoutComponent } from './components/layout/shell-layout.component';

@NgModule({
  declarations: [ShellLayoutComponent],
  imports: [
    CommonModule, RouterModule,
    MatSidenavModule, MatToolbarModule,
    MatListModule, MatIconModule, MatButtonModule,
  ],
  exports: [ShellLayoutComponent],
})
export class SharedModule {}
