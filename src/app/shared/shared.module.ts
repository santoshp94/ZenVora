import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AdminLayoutComponent } from './layout/admin/admin-layout.component';
import { NavigationComponent } from './layout/admin/navigation/navigation.component';
import { NavContentComponent } from './layout/admin/navigation/nav-content.component';
import { NavGroupComponent } from './layout/admin/navigation/nav-group.component';
import { NavCollapseComponent } from './layout/admin/navigation/nav-collapse.component';
import { NavItemComponent } from './layout/admin/navigation/nav-item.component';
import { NavBarComponent } from './layout/admin/nav-bar/nav-bar.component';
import { NavRightComponent } from './layout/admin/nav-bar/nav-right.component';
import { BreadcrumbComponent } from './layout/admin/breadcrumb.component';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    NavigationComponent,
    NavContentComponent,
    NavGroupComponent,
    NavCollapseComponent,
    NavItemComponent,
    NavBarComponent,
    NavRightComponent,
    BreadcrumbComponent,
  ],
  imports: [CommonModule, RouterModule],
  exports: [AdminLayoutComponent],
})
export class SharedModule {}
