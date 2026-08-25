import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-yoy-growth-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Year-on-Year Revenue Growth</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class YoyGrowthChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getYoyGrowth(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'bar',
        data: {
          labels: data.map(d => d.financialYear),
          datasets: [
            {
              label: 'Total Revenue',
              data: data.map(d => d.totalRevenue),
              backgroundColor: 'rgba(66, 165, 245, 0.8)',
            },
            {
              label: 'Growth %',
              data: data.map(d => d.growthPercent),
              backgroundColor: 'rgba(171, 71, 188, 0.8)',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true },
          },
        },
      };
    });
  }
}
