import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { TenantTheme } from '../models/app.models';
import { environment } from '../../../environments/environment';

export interface TenantKeyConfig {
  aesKey: string;
  aesIv: string;
  hmacSecret: string;
}

@Injectable({ providedIn: 'root' })
export class TenantConfigService {
  private _theme$ = new BehaviorSubject<TenantTheme | null>(null);
  private _keyConfig: TenantKeyConfig | null = null;

  readonly theme$ = this._theme$.asObservable();

  get theme(): TenantTheme | null { return this._theme$.value; }
  get keyConfig(): TenantKeyConfig | null { return this._keyConfig; }
  get isOrganisation(): boolean { return this._theme$.value?.appType === 'organisation'; }

  constructor(private http: HttpClient) {}

  async initialize(): Promise<void> {
    await Promise.all([this.loadTheme(), this.loadKeyConfig()]);
  }

  private async loadTheme(): Promise<void> {
    try {
      const theme = await firstValueFrom(
        this.http.get<TenantTheme>(
          `${environment.apiGatewayUrl}/api/member/organisation/theme?programId=${environment.programId}`
        )
      );
      this._theme$.next(theme);
    } catch {
      // Fallback to individual theme
      this._theme$.next({
        programId: environment.programId,
        appType: 'individual',
      });
    }
  }

  private async loadKeyConfig(): Promise<void> {
    try {
      this._keyConfig = await firstValueFrom(
        this.http.get<TenantKeyConfig>(
          `${environment.apiGatewayUrl}/api/config/client-keys/${environment.programId}/${environment.applicationId}`
        )
      );
    } catch {
      this._keyConfig = null;
    }
  }
}
