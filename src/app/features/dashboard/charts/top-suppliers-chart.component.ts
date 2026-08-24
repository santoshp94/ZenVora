import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-top-suppliers-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Top Suppliers by Purchase Value</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class TopSuppliersChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getTopSuppliers(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'bar',
        data: {
          labels: data.map(d => d.supplierName),
          datasets: [
            {
              label: 'Purchase Value (₹)',
              data: data.map(d => d.totalPurchaseValue),
              backgroundColor: 'rgba(92, 107, 192, 0.8)',
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => ` ₹${(ctx.raw as number).toLocaleString()}`,
              },
            },
          },
          scales: {
            x: { beginAtZero: true },
            y: { grid: { display: false } },
          },
        },
      };
    });
  }
}
