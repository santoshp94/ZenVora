import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler,
  HttpEvent, HttpContext, HttpContextToken,
} from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { switchMap, take } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { DpopService } from '../crypto/dpop.service';
import { selectAccessToken } from '../../store/auth/auth.selectors';
import { environment } from '../../../environments/environment';

export const MODULE_ID = new HttpContextToken<number>(() => environment.moduleIds.member);

@Injectable()
export class GatewayInterceptor implements HttpInterceptor {
  constructor(private store: Store, private dpop: DpopService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!req.url.startsWith(environment.apiGatewayUrl)) {
      return next.handle(req);
    }

    if (!this.dpop.isReady) {
      return next.handle(req);
    }

    return this.store.select(selectAccessToken).pipe(
      take(1),
      switchMap(token =>
        from(this.dpop.createProof(req.method, req.url)).pipe(
          switchMap(dpopProof => {
            const moduleId = req.context.get(MODULE_ID);

            let headers = req.headers
              .set('ProgramId', environment.programId.toString())
              .set('ApplicationId', environment.applicationId.toString())
              .set('ModuleId', moduleId.toString())
              .set('Content-Type', 'application/json')
              .set('DPoP', dpopProof);

            if (token) headers = headers.set('Authorization', `Bearer ${token}`);

            return next.handle(req.clone({ headers }));
          }),
        )
      ),
    );
  }
}
