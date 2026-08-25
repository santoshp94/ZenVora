import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LandingRoutingModule } from './landing-routing.module';
import { LandingComponent } from './landing.component';
import { AboutComponent } from './about/about.component';
import { PrivacyComponent } from './privacy/privacy.component';

@NgModule({
  declarations: [LandingComponent, AboutComponent, PrivacyComponent],
  imports: [CommonModule, RouterModule, LandingRoutingModule],
})
export class LandingModule {}
