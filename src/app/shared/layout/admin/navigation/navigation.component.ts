import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navigation',
  standalone: false,
  template: `
    <div class="navbar-wrapper">
      <app-nav-content (onNavMobCollapse)="navMobCollapse()"></app-nav-content>
    </div>
  `,
})
export class NavigationComponent {
  @Output() onNavMobCollapse = new EventEmitter<void>();
  windowWidth = window.innerWidth;

  navMobCollapse() {
    if (this.windowWidth < 992) this.onNavMobCollapse.emit();
  }
}
