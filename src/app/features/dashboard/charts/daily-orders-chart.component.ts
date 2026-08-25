import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-daily-orders-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Daily Orders This Month</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class DailyOrdersChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getDailyOrders(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'line',
        data: {
          labels: data.map(d => d.label),
          datasets: [
            {
              label: 'Order Count',
              data: data.map(d => d.totalOrders),
              borderColor: 'rgba(66, 165, 245, 1)',
              backgroundColor: 'rgba(66, 165, 245, 0.15)',
              fill: true,
              tension: 0.4,
              yAxisID: 'yCount',
            },
            {
              label: 'Total Value (₹)',
              data: data.map(d => d.totalRevenue),
              borderColor: 'rgba(102, 187, 106, 1)',
              backgroundColor: 'rgba(102, 187, 106, 0.15)',
              fill: true,
              tension: 0.4,
              yAxisID: 'yValue',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } },
          scales: {
            x: { grid: { display: false } },
            yCount: {
              type: 'linear',
              position: 'left',
              beginAtZero: true,
              title: { display: true, text: 'Orders' },
            },
            yValue: {
              type: 'linear',
              position: 'right',
              beginAtZero: true,
              grid: { drawOnChartArea: false },
              title: { display: true, text: '₹ Value' },
            },
          },
        },
      };
    });
  }
}
