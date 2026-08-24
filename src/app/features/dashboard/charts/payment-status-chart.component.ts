import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-payment-status-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Payment Status Distribution</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class PaymentStatusChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  private readonly colors = [
    'rgba(102, 187, 106, 0.85)',
    'rgba(239, 83, 80, 0.85)',
    'rgba(255, 167, 38, 0.85)',
    'rgba(66, 165, 245, 0.85)',
    'rgba(171, 71, 188, 0.85)',
  ];

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getPaymentStatus(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'pie',
        data: {
          labels: data.map(d => d.status),
          datasets: [
            {
              data: data.map(d => d.count),
              backgroundColor: data.map((_, i) => this.colors[i % this.colors.length]),
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'right' },
            tooltip: {
              callbacks: {
                label: ctx => ` ${ctx.label}: ${ctx.raw} orders`,
              },
            },
          },
        },
      };
    });
  }
}
