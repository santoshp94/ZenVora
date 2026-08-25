import { Injectable } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { MODULE_ID } from '../../../core/interceptors/gateway.interceptor';
import { ChartCacheService } from '../../../core/cache/chart-cache.service';
import {
  IncomeExpenditureMonthDto,
  MonthlyProfitLossDto,
  YoyGrowthDto,
  FastMovingItemDto,
  SlowMovingItemDto,
  ExpenditureBreakdownDto,
  DailyOrderDto,
  TopSupplierDto,
  PaymentStatusDto,
  SalaryVsOtherDto,
} from '../models/chart.models';

@Injectable({ providedIn: 'root' })
export class ChartService {
  private readonly base = `${environment.apiGatewayUrl}/api/reporting/dashboard`;
  private readonly ctx = new HttpContext().set(MODULE_ID, 0);

  constructor(private http: HttpClient, private cache: ChartCacheService) {}

  getIncomeExpenditure(financialYear: string): Observable<IncomeExpenditureMonthDto[]> {
    const key = `income-expenditure:${financialYear}`;
    const cached = this.cache.get<IncomeExpenditureMonthDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<IncomeExpenditureMonthDto[]>(`${this.base}/income-expenditure`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getProfitLoss(financialYear: string): Observable<MonthlyProfitLossDto[]> {
    const key = `profit-loss:${financialYear}`;
    const cached = this.cache.get<MonthlyProfitLossDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<MonthlyProfitLossDto[]>(`${this.base}/profit-loss`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getYoyGrowth(financialYear: string): Observable<YoyGrowthDto[]> {
    const key = `yoy-growth:${financialYear}`;
    const cached = this.cache.get<YoyGrowthDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<YoyGrowthDto[]>(`${this.base}/yoy-growth`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getFastMovingItems(financialYear: string, supplierId?: number): Observable<FastMovingItemDto[]> {
    const key = `fast-moving:${financialYear}:${supplierId ?? 'all'}`;
    const cached = this.cache.get<FastMovingItemDto[]>(key);
    if (cached) return of(cached);
    const params: Record<string, string | number> = { financialYear };
    if (supplierId != null) params['supplierId'] = supplierId;
    return this.http.get<FastMovingItemDto[]>(`${this.base}/fast-moving`, {
      params, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getSlowMovingItems(financialYear: string): Observable<SlowMovingItemDto[]> {
    const key = `slow-moving:${financialYear}`;
    const cached = this.cache.get<SlowMovingItemDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<SlowMovingItemDto[]>(`${this.base}/slow-moving`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getExpenditureBreakdown(financialYear: string): Observable<ExpenditureBreakdownDto[]> {
    const key = `expenditure-breakdown:${financialYear}`;
    const cached = this.cache.get<ExpenditureBreakdownDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<ExpenditureBreakdownDto[]>(`${this.base}/expenditure-breakdown`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getDailyOrders(financialYear: string): Observable<DailyOrderDto[]> {
    const key = `daily-orders:${financialYear}`;
    const cached = this.cache.get<DailyOrderDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<DailyOrderDto[]>(`${this.base}/daily-orders`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getTopSuppliers(financialYear: string): Observable<TopSupplierDto[]> {
    const key = `top-suppliers:${financialYear}`;
    const cached = this.cache.get<TopSupplierDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<TopSupplierDto[]>(`${this.base}/top-suppliers`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getPaymentStatus(financialYear: string): Observable<PaymentStatusDto[]> {
    const key = `payment-status:${financialYear}`;
    const cached = this.cache.get<PaymentStatusDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<PaymentStatusDto[]>(`${this.base}/payment-status`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }

  getSalaryVsOther(financialYear: string): Observable<SalaryVsOtherDto[]> {
    const key = `salary-vs-other:${financialYear}`;
    const cached = this.cache.get<SalaryVsOtherDto[]>(key);
    if (cached) return of(cached);
    return this.http.get<SalaryVsOtherDto[]>(`${this.base}/salary-vs-other`, {
      params: { financialYear }, context: this.ctx,
    }).pipe(tap(data => this.cache.set(key, data)));
  }
}
