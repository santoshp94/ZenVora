import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { ChartService } from '../services/chart.service';

@Component({
  selector: 'app-salary-vs-other-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Salary vs Other Expenditure</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" />
      </mat-card-content>
    </mat-card>
  `,
})
export class SalaryVsOtherChartComponent implements OnChanges {
  @Input() financialYear!: string;

  chartConfig: ChartConfiguration | null = null;

  constructor(private chartService: ChartService) {}

  ngOnChanges(): void {
    if (!this.financialYear) return;
    this.chartService.getSalaryVsOther(this.financialYear).subscribe(data => {
      this.chartConfig = {
        type: 'bar',
        data: {
          labels: data.map(d => d.label),
          datasets: [
            {
              label: 'Salary',
              data: data.map(d => d.salaryAmount),
              backgroundColor: 'rgba(171, 71, 188, 0.8)',
              stack: 'expenditure',
            },
            {
              label: 'Other',
              data: data.map(d => d.otherAmount),
              backgroundColor: 'rgba(255, 112, 67, 0.8)',
              stack: 'expenditure',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'top' } },
          scales: {
            x: { stacked: true, grid: { display: false } },
            y: { stacked: true, beginAtZero: true },
          },
        },
      };
    });
  }
}
