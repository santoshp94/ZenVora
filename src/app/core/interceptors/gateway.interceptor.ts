import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler,
  HttpEvent, HttpContext, HttpContextToken
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { map, switchMap, take } from 'rxjs/operators';
import { CryptoService } from '../crypto/crypto.service';
import { TenantConfigService } from '../config/tenant-config.service';
import { selectAccessToken } from '../../store/auth/auth.selectors';
import { environment } from '../../../environments/environment';

export const MODULE_ID = new HttpContextToken<number>(() => environment.moduleIds.member);
export const SKIP_ENCRYPTION = new HttpContextToken<boolean>(() => false);

@Injectable()
export class GatewayInterceptor implements HttpInterceptor {
  constructor(
    private store: Store,
    private crypto: CryptoService,
    private tenantConfig: TenantConfigService,
  ) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!req.url.startsWith(environment.apiGatewayUrl)) {
      return next.handle(req);
    }

    return this.store.select(selectAccessToken).pipe(
      take(1),
      map(token => {
        const moduleId = req.context.get(MODULE_ID);
        const skipEncryption = req.context.get(SKIP_ENCRYPTION);
        const keyConfig = this.tenantConfig.keyConfig;

        let body = req.body ? JSON.stringify(req.body) : '';
        let hmac = '';

        if (!skipEncryption && keyConfig && body) {
          const encrypted = this.crypto.encrypt(body, keyConfig.aesKey, keyConfig.aesIv);
          hmac = this.crypto.hmacSign(encrypted, keyConfig.hmacSecret);
          body = encrypted;
        } else if (!skipEncryption && keyConfig && !body) {
          // Empty body — sign empty string
          hmac = this.crypto.hmacSign('', keyConfig.hmacSecret);
        }

        let headers = req.headers
          .set('ProgramId', environment.programId.toString())
          .set('ApplicationId', environment.applicationId.toString())
          .set('ModuleId', moduleId.toString())
          .set('Content-Type', 'application/json');

        if (hmac) headers = headers.set('Hmac', hmac);
        if (token) headers = headers.set('Authorization', `Bearer ${token}`);

        return req.clone({
          headers,
          body: body || null,
        });
      }),
      switchMap(cloned => next.handle(cloned)),
    );
  }
}
