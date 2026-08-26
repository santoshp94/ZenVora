import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';
import { NavigationItem, NavigationService } from './navigation/navigation.service';

interface Breadcrumb { title: string; url: string | false; breadcrumbs: boolean; }

@Component({
  selector: 'app-breadcrumb',
  standalone: false,
  template: `
    <ng-container *ngIf="navigationList.length">
      <div class="page-header" *ngIf="navigationList[navigationList.length - 1]?.breadcrumbs !== false">
        <div class="page-block">
          <div class="row align-items-center">
            <div class="col-md-12">
              <div class="page-header-title">
                <h5 class="m-b-10">{{ navigationList[navigationList.length - 1]?.title }}</h5>
              </div>
              <ul class="breadcrumb">
                <li class="breadcrumb-item"><a routerLink="/app/dashboard"><i class="feather icon-home"></i></a></li>
                <ng-container *ngFor="let crumb of navigationList">
                  <li class="breadcrumb-item" *ngIf="crumb.url !== false"><a [routerLink]="crumb.url">{{ crumb.title }}</a></li>
                  <li class="breadcrumb-item" *ngIf="crumb.url === false"><a href="javascript:">{{ crumb.title }}</a></li>
                </ng-container>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class BreadcrumbComponent implements OnInit {
  navigationList: Breadcrumb[] = [];

  constructor(private router: Router, private navService: NavigationService, private titleService: Title) {}

  ngOnInit() {
    this.filterNavigation(this.router.url);
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.filterNavigation(e.urlAfterRedirects || e.url);
    });
  }

  private filterNavigation(activeLink: string) {
    const allItems = this.navService.get();
    let result: Breadcrumb[] = [];
    let title = 'InventoryMS';

    const walk = (items: NavigationItem[], parents: Breadcrumb[]) => {
      for (const item of items) {
        if (item.type === 'item' && item.url === activeLink) {
          result = [...parents, { title: item.title, url: item.url ?? false, breadcrumbs: item.breadcrumbs ?? true }];
          title = item.title;
          return;
        }
        if (item.children) {
          walk(item.children, item.type !== 'group'
            ? [...parents, { title: item.title, url: item.url ?? false, breadcrumbs: item.breadcrumbs ?? true }]
            : parents);
        }
      }
    };
    walk(allItems, []);
    this.navigationList = result;
    this.titleService.setTitle(`${title} | InventoryMS`);
  }
}
