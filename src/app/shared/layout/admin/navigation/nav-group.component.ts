import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavigationItem } from './navigation.service';
import { AppConfig } from '../../../../app-config';

@Component({
  selector: 'app-nav-group',
  standalone: false,
  template: `
    <ng-container *ngIf="!item.hidden">
      <li class="nav-item pcoded-menu-caption"><label>{{ item.title }}</label></li>
      <ng-container *ngFor="let child of item.children">
        <app-nav-group    *ngIf="child.type === 'group'"    [item]="child"></app-nav-group>
        <app-nav-collapse *ngIf="child.type === 'collapse'" [item]="child"></app-nav-collapse>
        <app-nav-item     *ngIf="child.type === 'item'"     [item]="child"></app-nav-item>
      </ng-container>
    </ng-container>
  `,
})
export class NavGroupComponent implements OnInit {
  @Input() item!: NavigationItem;

  constructor(private router: Router) {}

  ngOnInit() {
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
}
