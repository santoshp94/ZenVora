import { Injectable } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MODULE_ID } from '../../../core/interceptors/gateway.interceptor';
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
  private readonly base = `${environment.apiGatewayUrl}/api/report/dashboard`;
  private readonly ctx = new HttpContext().set(MODULE_ID, 0);

  constructor(private http: HttpClient) {}

  getIncomeExpenditure(financialYear: string): Observable<IncomeExpenditureMonthDto[]> {
    return this.http.get<IncomeExpenditureMonthDto[]>(`${this.base}/income-expenditure`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getProfitLoss(financialYear: string): Observable<MonthlyProfitLossDto[]> {
    return this.http.get<MonthlyProfitLossDto[]>(`${this.base}/profit-loss`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getYoyGrowth(financialYear: string): Observable<YoyGrowthDto[]> {
    return this.http.get<YoyGrowthDto[]>(`${this.base}/yoy-growth`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getFastMovingItems(financialYear: string, supplierId?: number): Observable<FastMovingItemDto[]> {
    const params: Record<string, string | number> = { financialYear };
    if (supplierId != null) params['supplierId'] = supplierId;
    return this.http.get<FastMovingItemDto[]>(`${this.base}/fast-moving-items`, {
      params, context: this.ctx,
    });
  }

  getSlowMovingItems(financialYear: string): Observable<SlowMovingItemDto[]> {
    return this.http.get<SlowMovingItemDto[]>(`${this.base}/slow-moving-items`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getExpenditureBreakdown(financialYear: string): Observable<ExpenditureBreakdownDto[]> {
    return this.http.get<ExpenditureBreakdownDto[]>(`${this.base}/expenditure-breakdown`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getDailyOrders(financialYear: string): Observable<DailyOrderDto[]> {
    return this.http.get<DailyOrderDto[]>(`${this.base}/daily-orders`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getTopSuppliers(financialYear: string): Observable<TopSupplierDto[]> {
    return this.http.get<TopSupplierDto[]>(`${this.base}/top-suppliers`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getPaymentStatus(financialYear: string): Observable<PaymentStatusDto[]> {
    return this.http.get<PaymentStatusDto[]>(`${this.base}/payment-status`, {
      params: { financialYear }, context: this.ctx,
    });
  }

  getSalaryVsOther(financialYear: string): Observable<SalaryVsOtherDto[]> {
    return this.http.get<SalaryVsOtherDto[]>(`${this.base}/salary-vs-other`, {
      params: { financialYear }, context: this.ctx,
    });
  }
}
