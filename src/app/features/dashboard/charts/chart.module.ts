import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BaseChartComponent } from './base-chart.component';
import { IncomeExpenditureChartComponent } from './income-expenditure-chart.component';
import { ProfitLossChartComponent } from './profit-loss-chart.component';
import { YoyGrowthChartComponent } from './yoy-growth-chart.component';
import { FastMovingChartComponent } from './fast-moving-chart.component';
import { SlowMovingChartComponent } from './slow-moving-chart.component';
import { ExpenditureBreakdownChartComponent } from './expenditure-breakdown-chart.component';
import { DailyOrdersChartComponent } from './daily-orders-chart.component';
import { TopSuppliersChartComponent } from './top-suppliers-chart.component';
import { PaymentStatusChartComponent } from './payment-status-chart.component';
import { SalaryVsOtherChartComponent } from './salary-vs-other-chart.component';

const CHART_COMPONENTS = [
  BaseChartComponent, IncomeExpenditureChartComponent, ProfitLossChartComponent,
  YoyGrowthChartComponent, FastMovingChartComponent, SlowMovingChartComponent,
  ExpenditureBreakdownChartComponent, DailyOrdersChartComponent, TopSuppliersChartComponent,
  PaymentStatusChartComponent, SalaryVsOtherChartComponent,
];

@NgModule({
  declarations: CHART_COMPONENTS,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule, MatSelectModule, MatFormFieldModule],
  exports: CHART_COMPONENTS,
})
export class ChartModule {}
