import { Component, EventEmitter, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppConfig } from '../../../../app-config';
import { selectTheme } from '../../../../store/tenant/tenant.store';
import { TenantTheme } from '../../../../core/models/app.models';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  template: `
    <div class="m-header">
      <a href="javascript:" class="mobile-menu" id="mobile-collapse" (click)="navCollapse()"><span></span></a>
      <a routerLink="/app/dashboard" class="b-brand">
        <ng-container *ngIf="(theme$ | async) as theme">
          <img *ngIf="theme.logoUrl" [src]="theme.logoUrl" class="logo" alt="logo" style="height:32px;" />
          <span class="b-title" *ngIf="!theme.logoUrl">{{ theme.organisationName || appName }}</span>
        </ng-container>
        <span class="b-title" *ngIf="!(theme$ | async)?.logoUrl && !(theme$ | async)?.organisationName">{{ appName }}</span>
      </a>
      <a class="mob-toggler" [class.on]="menuClass" href="javascript:" (click)="toggleMobOption()">
        <i class="feather icon-more-vertical"></i>
      </a>
    </div>
    <div class="collapse navbar-collapse" [style.display]="collapseStyle">
      <app-nav-right class="ml-auto"></app-nav-right>
    </div>
  `,
})
export class NavBarComponent {
  @Output() onNavCollapse = new EventEmitter<void>();
  @Output() onNavHeaderMobCollapse = new EventEmitter<void>();

  menuClass = false;
  collapseStyle = 'none';
  windowWidth = window.innerWidth;
  appName = AppConfig.config.appName;
  theme$: Observable<TenantTheme | null>;

  constructor(private store: Store) {
    this.theme$ = this.store.select(selectTheme);
  }

  toggleMobOption() {
    this.menuClass = !this.menuClass;
    this.collapseStyle = this.menuClass ? 'block' : 'none';
  }

  navCollapse() {
    if (this.windowWidth >= 992) {
      this.onNavCollapse.emit();
    } else {
      this.onNavHeaderMobCollapse.emit();
    }
  }
}
