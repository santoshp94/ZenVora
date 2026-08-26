import { Component, Input } from '@angular/core';
import { NavigationItem } from './navigation.service';
import { AppConfig } from '../../../../app-config';

@Component({
  selector: 'app-nav-item',
  standalone: false,
  template: `
    <ng-container *ngIf="!item.hidden">
      <li [ngClass]="item.classes" *ngIf="item.url && !item.target" [routerLinkActive]="['active']">
        <a class="nav-link" [routerLink]="[item.url]" (click)="closeOtherMenu($event)">
          <span *ngIf="item.icon" class="pcoded-micon"><i class="{{ item.icon }}"></i></span>
          <span class="pcoded-mtext" *ngIf="item.icon; else directTitle">{{ item.title }}</span>
          <ng-template #directTitle>{{ item.title }}</ng-template>
          <span *ngIf="item.badge && themeLayout === 'vertical'" class="pcoded-badge badge" [ngClass]="item.badge!.type">{{ item.badge!.title }}</span>
        </a>
      </li>
      <li [ngClass]="item.classes" *ngIf="item.url && item.target">
        <a target="_blank" [href]="item.url">
          <span *ngIf="item.icon" class="pcoded-micon"><i class="{{ item.icon }}"></i></span>
          <span class="pcoded-mtext" *ngIf="item.icon; else directTitle2">{{ item.title }}</span>
          <ng-template #directTitle2>{{ item.title }}</ng-template>
        </a>
      </li>
    </ng-container>
  `,
})
export class NavItemComponent {
  @Input() item!: NavigationItem;
  themeLayout = AppConfig.config.layout;

  closeOtherMenu(event: Event) {
    if (AppConfig.config.layout === 'vertical') {
      const ele = event.target as HTMLElement;
      const parent = ele.parentElement!;
      const up_parent = parent.parentElement?.parentElement;
      const last_parent = up_parent?.parentElement;
      document.querySelectorAll('.pcoded-hasmenu').forEach(s => s.classList.remove('active', 'pcoded-trigger'));
      if (parent.classList.contains('pcoded-hasmenu')) {
        parent.classList.add('pcoded-trigger', 'active');
      } else if (up_parent?.classList.contains('pcoded-hasmenu')) {
        up_parent.classList.add('pcoded-trigger', 'active');
      } else if (last_parent?.classList.contains('pcoded-hasmenu')) {
        last_parent.classList.add('pcoded-trigger', 'active');
      }
      document.querySelector('app-navigation.pcoded-navbar')?.classList.remove('mob-open');
    }
  }
}
