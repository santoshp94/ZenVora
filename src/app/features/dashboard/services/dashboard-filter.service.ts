import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardFilterService {
  private readonly _financialYear$ = new BehaviorSubject<string>(this.currentFY());

  readonly financialYear$ = this._financialYear$.asObservable();

  get financialYear(): string {
    return this._financialYear$.value;
  }

  setFinancialYear(year: string): void {
    this._financialYear$.next(year);
  }

  private currentFY(): string {
    const now = new Date();
    const year = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
    return `${year}-${(year + 1).toString().slice(2)}`;
  }
}
