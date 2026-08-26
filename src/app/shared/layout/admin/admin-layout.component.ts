import { Component, NgZone, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppConfig } from '../../../app-config';
import { selectPlanExpiryWarning } from '../../../store/auth/auth.selectors';

@Component({
  selector: 'app-admin-layout',
  standalone: false,
  template: `
    <app-navigation
      class="pcoded-navbar"
      [ngClass]="{ 'navbar-collapsed': navCollapsed, 'mob-open': navCollapsedMob }"
      (onNavMobCollapse)="navMobClick()"
    ></app-navigation>

    <app-nav-bar
      class="navbar pcoded-header navbar-expand-lg navbar-light"
      [ngClass]="appConfig.headerBackColor"
      (onNavCollapse)="navCollapsed = !navCollapsed"
      (onNavHeaderMobCollapse)="navMobClick()"
    ></app-nav-bar>

    <div class="pcoded-main-container">
      <div class="pcoded-content">
        <div *ngIf="planWarning$ | async" class="alert alert-warning m-b-20" role="alert">
          ⚠️ Your plan is expiring soon. <a routerLink="/app/member/plans">Renew now</a>
        </div>
        <app-breadcrumb></app-breadcrumb>
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
})
export class AdminLayoutComponent implements OnInit {
  appConfig = AppConfig.config;
  navCollapsed: boolean;
  navCollapsedMob = false;
  windowWidth = window.innerWidth;
  planWarning$: Observable<boolean>;

  constructor(private zone: NgZone, private store: Store) {
    this.navCollapsed = this.windowWidth >= 992 ? AppConfig.config.collapseMenu : false;
    this.planWarning$ = store.select(selectPlanExpiryWarning);
  }

  ngOnInit() {
    if (this.windowWidth < 992) {
      AppConfig.config.layout = 'vertical';
      setTimeout(() => {
        document.querySelector('.pcoded-navbar')?.classList.add('menupos-static');
        const el = document.querySelector('#nav-ps-flat-able') as HTMLElement;
        if (el) el.style.maxHeight = '100%';
      }, 500);
    }
  }

  navMobClick() {
    if (this.windowWidth < 992) {
      if (this.navCollapsedMob && !document.querySelector('app-navigation.pcoded-navbar')?.classList.contains('mob-open')) {
        this.navCollapsedMob = !this.navCollapsedMob;
        setTimeout(() => (this.navCollapsedMob = !this.navCollapsedMob), 100);
      } else {
        this.navCollapsedMob = !this.navCollapsedMob;
      }
    }
  }
}
