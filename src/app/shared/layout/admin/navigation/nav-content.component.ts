import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { NavigationItem, NavigationService } from './navigation.service';
import { AppConfig } from '../../../../app-config';
import { selectUser } from '../../../../store/auth/auth.selectors';
import { UserContext } from '../../../../core/models/app.models';
import { logout } from '../../../../store/auth/auth.actions';

@Component({
  selector: 'app-nav-content',
  standalone: false,
  template: `
    <div class="navbar-content">
      <div class="main-menu-header">
        <img class="img-radius" src="assets/images/user/avatar-2.jpg" alt="User" />
        <div class="user-details" (click)="isNavProfile = !isNavProfile">
          <span>{{ (user$ | async)?.firstName }} {{ (user$ | async)?.lastName }}</span>
          <div id="more-details">
            {{ (user$ | async)?.roleName }}
            <i class="fa m-l-5" [class.fa-chevron-up]="isNavProfile" [class.fa-chevron-down]="!isNavProfile"></i>
          </div>
        </div>
      </div>
      <div class="collapse" *ngIf="isNavProfile" style="display:block;">
        <ul class="list-inline">
          <li class="list-inline-item"><a href="javascript:"><i class="feather icon-user m-r-5"></i></a></li>
          <li class="list-inline-item">
            <a href="javascript:" class="text-danger" (click)="signOut()"><i class="feather icon-power m-r-5"></i></a>
          </li>
        </ul>
      </div>
      <ul class="nav pcoded-inner-navbar" (click)="fireOutClick()">
        <ng-container *ngFor="let item of navigation">
          <app-nav-group    *ngIf="item.type === 'group'"    [item]="item"></app-nav-group>
          <app-nav-collapse *ngIf="item.type === 'collapse'" [item]="item"></app-nav-collapse>
          <app-nav-item     *ngIf="item.type === 'item'"     [item]="item"></app-nav-item>
        </ng-container>
      </ul>
    </div>
  `,
})
export class NavContentComponent implements OnInit {
  @Output() onNavMobCollapse = new EventEmitter<void>();

  navigation: NavigationItem[] = [];
  isNavProfile = false;
  user$!: Observable<UserContext | null>;
  windowWidth = window.innerWidth;

  constructor(private navService: NavigationService, private router: Router, private store: Store) {}

  ngOnInit() {
    this.user$ = this.store.select(selectUser);
    this.store.select(selectUser).subscribe(user => {
      this.navigation = this.navService.get((user as UserContext | null)?.roleName);
    });
    if (this.windowWidth < 992) {
      AppConfig.config.layout = 'vertical';
      setTimeout(() => {
        document.querySelector('.pcoded-navbar')?.classList.add('menupos-static');
        const el = document.querySelector('#nav-ps-flat-able') as HTMLElement;
        if (el) el.style.maxHeight = '100%';
      }, 500);
    }
  }

  navMob() {
    if (this.windowWidth < 992 && document.querySelector('app-navigation.pcoded-navbar')?.classList.contains('mob-open')) {
      this.onNavMobCollapse.emit();
    }
  }

  fireOutClick() {
    const currentUrl = this.router.url;
    const ele = document.querySelector(`a.nav-link[href='${currentUrl}']`);
    if (ele) {
      const parent = ele.parentElement!;
      const up_parent = parent.parentElement?.parentElement;
      const last_parent = up_parent?.parentElement;
      if (parent.classList.contains('pcoded-hasmenu')) {
        if (AppConfig.config.layout === 'vertical') parent.classList.add('pcoded-trigger');
        parent.classList.add('active');
      } else if (up_parent?.classList.contains('pcoded-hasmenu')) {
        if (AppConfig.config.layout === 'vertical') up_parent.classList.add('pcoded-trigger');
        up_parent.classList.add('active');
      } else if (last_parent?.classList.contains('pcoded-hasmenu')) {
        if (AppConfig.config.layout === 'vertical') last_parent.classList.add('pcoded-trigger');
        last_parent.classList.add('active');
      }
    }
  }

  signOut() { this.store.dispatch(logout()); }
}
