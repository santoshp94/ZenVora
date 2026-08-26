import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../../../store/auth/auth.selectors';
import { logout } from '../../../../store/auth/auth.actions';
import { UserContext } from '../../../../core/models/app.models';

@Component({
  selector: 'app-nav-right',
  standalone: false,
  template: `
    <ul class="navbar-nav ml-auto">
      <li>
        <div class="drp-user dropdown" style="position:relative;">
          <a href="javascript:" (click)="toggleDropdown()" style="cursor:pointer;">
            <i class="feather icon-user"></i>
          </a>
          <div class="dropdown-menu-right profile-notification" *ngIf="dropdownOpen"
               style="position:absolute;right:0;top:100%;z-index:1050;display:block;">
            <div class="pro-head">
              <img src="assets/images/user/avatar-1.jpg" class="img-radius" alt="User" />
              <span>{{ (user$ | async)?.firstName }} {{ (user$ | async)?.lastName }}</span>
              <a href="javascript:" class="dud-logout" title="Logout" (click)="signOut()">
                <i class="feather icon-log-out"></i>
              </a>
            </div>
            <ul class="pro-body">
              <li><a href="javascript:" class="dropdown-item"><i class="feather icon-user"></i> Profile</a></li>
              <li><a href="javascript:" class="dropdown-item" (click)="signOut()"><i class="feather icon-log-out"></i> Logout</a></li>
            </ul>
          </div>
        </div>
      </li>
    </ul>
  `,
})
export class NavRightComponent {
  user$: Observable<UserContext | null>;
  dropdownOpen = false;

  constructor(private store: Store) {
    this.user$ = this.store.select(selectUser);
  }

  toggleDropdown() { this.dropdownOpen = !this.dropdownOpen; }

  signOut() {
    this.dropdownOpen = false;
    this.store.dispatch(logout());
  }
}
