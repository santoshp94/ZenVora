import { Component, Input, OnInit } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';
import { NavigationItem } from './navigation.service';
import { AppConfig } from '../../../../app-config';

@Component({
  selector: 'app-nav-collapse',
  standalone: false,
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-100%)', display: 'block' }),
        animate('250ms ease-in', style({ transform: 'translateY(0%)' })),
      ]),
      transition(':leave', [
        animate('250ms ease-in', style({ transform: 'translateY(-100%)' })),
      ]),
    ]),
  ],
  template: `
    <ng-container *ngIf="!item.hidden">
      <li class="nav-item pcoded-hasmenu" [routerLinkActive]="['active']">
        <a [routerLinkActive]="['active']" href="javascript:" class="nav-link" (click)="navCollapse($event)">
          <span class="pcoded-micon" *ngIf="item.icon"><i class="{{ item.icon }}"></i></span>
          <span class="pcoded-mtext">{{ item.title }}
            <span *ngIf="item.badge" class="pcoded-badge badge" [ngClass]="item.badge!.type">{{ item.badge!.title }}</span>
          </span>
        </a>
        <ul class="pcoded-submenu" [routerLinkActive]="['active']">
          <ng-container *ngFor="let child of item.children">
            <app-nav-group    *ngIf="child.type === 'group'"    [item]="child"></app-nav-group>
            <app-nav-collapse *ngIf="child.type === 'collapse'" [item]="child"></app-nav-collapse>
            <app-nav-item     *ngIf="child.type === 'item'"     [item]="child"></app-nav-item>
          </ng-container>
        </ul>
      </li>
    </ng-container>
  `,
})
export class NavCollapseComponent implements OnInit {
  @Input() item!: NavigationItem;
  themeLayout = AppConfig.config.layout;

  ngOnInit() {}

  navCollapse(e: Event) {
    const parent = (e.target as HTMLElement).parentElement!;
    document.querySelectorAll('.pcoded-hasmenu').forEach(s => {
      if (s !== parent) s.classList.remove('pcoded-trigger');
    });
    let firstParent = parent.parentElement!;
    let preParent = parent.parentElement!.parentElement!;
    if (firstParent.classList.contains('pcoded-hasmenu')) {
      do {
        firstParent.classList.add('pcoded-trigger');
        firstParent = firstParent.parentElement!.parentElement!.parentElement!;
      } while (firstParent.classList.contains('pcoded-hasmenu'));
    } else if (preParent.classList.contains('pcoded-submenu')) {
      do {
        preParent.parentElement!.classList.add('pcoded-trigger');
        preParent = preParent.parentElement!.parentElement!.parentElement!;
      } while (preParent.classList.contains('pcoded-submenu'));
    }
    parent.classList.toggle('pcoded-trigger');
  }
}
