import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler,
  HttpEvent, HttpResponse,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { JSONResponse } from '../models/app.models';

@Injectable()
export class JsonResponseInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      map(event => {
        if (event instanceof HttpResponse && isJSONResponse(event.body)) {
          return event.clone({ body: event.body.data });
        }
        return event;
      }),
    );
  }
}

function isJSONResponse(body: unknown): body is JSONResponse<unknown> {
  return (
    body !== null &&
    typeof body === 'object' &&
    'status' in body &&
    'data' in body &&
    'message' in body
  );
}
