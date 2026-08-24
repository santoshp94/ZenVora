import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { DashboardFilterService } from './services/dashboard-filter.service';

interface DashboardSummary {
  todayOrders: number;
  totalProducts: number;
  lowStockCount: number;
  monthlyRevenue: number;
  monthlyExpenditure: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: false,
  template: `
    <div class="dashboard-header">
      <h2>Dashboard</h2>
      <mat-form-field appearance="outline" class="year-selector">
        <mat-label>Financial Year</mat-label>
        <mat-select [(value)]="selectedYear" (selectionChange)="onYearChange($event.value)">
          <mat-option *ngFor="let y of financialYears" [value]="y">{{ y }}</mat-option>
        </mat-select>
      </mat-form-field>
    </div>

    <div class="summary-grid" *ngIf="summary">
      <mat-card class="summary-card">
        <mat-icon color="primary">receipt_long</mat-icon>
        <div class="summary-value">{{ summary.todayOrders }}</div>
        <div class="summary-label">Today's Orders</div>
      </mat-card>
      <mat-card class="summary-card">
        <mat-icon color="accent">inventory_2</mat-icon>
        <div class="summary-value">{{ summary.totalProducts }}</div>
        <div class="summary-label">Total Products</div>
      </mat-card>
      <mat-card class="summary-card warn" *ngIf="summary.lowStockCount > 0">
        <mat-icon color="warn">warning</mat-icon>
        <div class="summary-value">{{ summary.lowStockCount }}</div>
        <div class="summary-label">Low Stock Items</div>
      </mat-card>
      <mat-card class="summary-card">
        <mat-icon color="primary">trending_up</mat-icon>
        <div class="summary-value">₹{{ summary.monthlyRevenue | number }}</div>
        <div class="summary-label">Monthly Revenue</div>
      </mat-card>
      <mat-card class="summary-card">
        <mat-icon color="warn">payments</mat-icon>
        <div class="summary-value">₹{{ summary.monthlyExpenditure | number }}</div>
        <div class="summary-label">Monthly Expenditure</div>
      </mat-card>
    </div>

    <div class="charts-grid">
      <app-income-expenditure-chart [financialYear]="selectedYear" />
      <app-profit-loss-chart [financialYear]="selectedYear" />
      <app-yoy-growth-chart [financialYear]="selectedYear" />
      <app-daily-orders-chart [financialYear]="selectedYear" />
      <app-fast-moving-chart [financialYear]="selectedYear" />
      <app-slow-moving-chart [financialYear]="selectedYear" />
      <app-expenditure-breakdown-chart [financialYear]="selectedYear" />
      <app-payment-status-chart [financialYear]="selectedYear" />
      <app-top-suppliers-chart [financialYear]="selectedYear" />
      <app-salary-vs-other-chart [financialYear]="selectedYear" />
    </div>
  `,
  styles: [`
    .dashboard-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .year-selector { width: 180px; }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .summary-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px;
      text-align: center;
    }
    .summary-value { font-size: 1.5rem; font-weight: 600; margin: 8px 0 4px; }
    .summary-label { font-size: 0.8rem; color: #666; }
    .charts-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
    @media (max-width: 768px) {
      .charts-grid { grid-template-columns: 1fr; }
    }
  `],
})
export class DashboardComponent implements OnInit {
  summary: DashboardSummary | null = null;
  selectedYear!: string;
  financialYears = this.buildFinancialYears();

  constructor(private http: HttpClient, private filterService: DashboardFilterService) {}

  ngOnInit(): void {
    this.selectedYear = this.filterService.financialYear;
    this.http.get<DashboardSummary>(`${environment.apiGatewayUrl}/api/reporting/dashboard`)
      .subscribe(data => this.summary = data);
  }

  onYearChange(year: string): void {
    this.filterService.setFinancialYear(year);
  }

  private buildFinancialYears(): string[] {
    const current = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => {
      const y = current - i;
      return `${y}-${(y + 1).toString().slice(2)}`;
    });
  }
}
