import { NgModule, APP_INITIALIZER } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app';
import { SharedModule } from './shared/shared.module';

import { authReducer } from './store/auth/auth.reducer';
import { tenantReducer } from './store/tenant/tenant.store';
import { AuthEffects } from './store/auth/auth.effects';

import { GatewayInterceptor } from './core/interceptors/gateway.interceptor';
import { JsonResponseInterceptor } from './core/interceptors/json-response.interceptor';
import { TokenRefreshInterceptor } from './core/interceptors/token-refresh.interceptor';
import { TenantConfigService } from './core/config/tenant-config.service';
import { ThemeService } from './core/services/theme.service';
import { DpopService } from './core/crypto/dpop.service';
import { environment } from '../environments/environment';

function initApp(tenantConfig: TenantConfigService, themeService: ThemeService, dpop: DpopService) {
  return () => Promise.all([tenantConfig.initialize(), dpop.init()]);
}

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    SharedModule,
    StoreModule.forRoot({ auth: authReducer, tenant: tenantReducer }),
    EffectsModule.forRoot([AuthEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: environment.production }),
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initApp,
      deps: [TenantConfigService, ThemeService, DpopService],
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: GatewayInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: JsonResponseInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TokenRefreshInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
