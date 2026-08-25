import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-profit-loss-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Net Profit / Loss (Monthly)</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class ProfitLossChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getProfitLoss(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'line',
        data: {
          labels: data.map(d => d.label),
          datasets: [
            {
              label: 'Net Profit',
              data: data.map(d => d.netProfit),
              borderColor: 'rgba(102, 187, 106, 1)',
              backgroundColor: 'rgba(102, 187, 106, 0.15)',
              fill: true,
              tension: 0.4,
            },
            {
              label: 'Expenditure',
              data: data.map(d => d.expenditure),
              borderColor: 'rgba(239, 83, 80, 1)',
              backgroundColor: 'rgba(239, 83, 80, 0.15)',
              fill: true,
              tension: 0.4,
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
