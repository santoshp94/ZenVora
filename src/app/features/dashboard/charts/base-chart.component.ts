import {
  Component, Input, OnChanges,
  OnDestroy, AfterViewInit, ElementRef, ViewChild,
} from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-base-chart',
  standalone: false,
  template: `
    <div class="chart-wrapper">
      <canvas #canvas></canvas>
    </div>
    <div class="chart-actions">
      <button mat-icon-button matTooltip="Export PNG" (click)="exportPng()">
        <mat-icon>download</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    .chart-wrapper { position: relative; width: 100%; height: 300px; }
    canvas { width: 100% !important; height: 100% !important; }
    .chart-actions { display: flex; justify-content: flex-end; margin-top: 4px; }
  `],
})
export class BaseChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() config!: ChartConfiguration;
  @Input() exportTitle = 'chart';
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private chart: Chart | null = null;

  ngAfterViewInit(): void {
    this.initChart();
  }

  ngOnChanges(): void {
    if (this.chart) {
      this.chart.data = this.config.data;
      this.chart.update();
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
    this.chart = null;
  }

  exportPng(): void {
    if (!this.chart) return;
    const link = document.createElement('a');
    link.download = `${this.exportTitle}.png`;
    link.href = this.chart.toBase64Image();
    link.click();
  }

  private initChart(): void {
    if (!this.config) return;
    this.chart = new Chart(this.canvasRef.nativeElement, this.config);
  }
}
