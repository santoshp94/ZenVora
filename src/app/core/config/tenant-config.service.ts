import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { TenantTheme } from '../models/app.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TenantConfigService {
  private _theme$ = new BehaviorSubject<TenantTheme | null>(null);
  private _loaded = false;

  readonly theme$ = this._theme$.asObservable();

  get theme(): TenantTheme | null { return this._theme$.value; }
  get isOrganisation(): boolean { return this._theme$.value?.appType === 'organisation'; }

  constructor(private http: HttpClient) {}

  async initialize(): Promise<void> {
    // No API call on init — theme loads lazily when authenticated shell needs it
  }

  async loadTheme(): Promise<void> {
    if (this._loaded) { return; }
    try {
      const theme = await firstValueFrom(
        this.http.get<TenantTheme>(
          `${environment.apiGatewayUrl}/api/member/organisation/theme?programId=${environment.programId}`
        )
      );
      this._theme$.next(theme);
    } catch {
      this._theme$.next({ programId: environment.programId, appType: 'individual' });
    }
    this._loaded = true;
  }
}
