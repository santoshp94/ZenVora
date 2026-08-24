import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { HttpClient, HttpContext } from '@angular/common/http';
import { ChartService } from '../services/chart.service';
import { MODULE_ID } from '../../../core/interceptors/gateway.interceptor';
import { environment } from '../../../../environments/environment';

interface SupplierOption { id: number; name: string; }

@Component({
  selector: 'app-fast-moving-chart',
  standalone: false,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Fast Moving Items (Top 10)</mat-card-title>
        <div class="supplier-filter">
          <mat-form-field appearance="outline" class="supplier-select">
            <mat-label>Supplier</mat-label>
            <mat-select [(value)]="selectedSupplierId" (selectionChange)="onSupplierChange()">
              <mat-option [value]="undefined">All Suppliers</mat-option>
              <mat-option *ngFor="let s of suppliers" [value]="s.id">{{ s.name }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </mat-card-header>
      <mat-card-content>
        <app-base-chart *ngIf="chartConfig" [config]="chartConfig" exportTitle="fast-moving-items" />
      </mat-card-content>
    </mat-card>
  `,
  styles: [`.supplier-filter { margin-left: auto; } .supplier-select { width: 160px; font-size: 13px; }`],
})
export class FastMovingChartComponent implements OnInit, OnChanges {
  @Input() financialYear!: string;
  @Input() supplierId?: number;

  chartConfig: ChartConfiguration | null = null;
  suppliers: SupplierOption[] = [];
  selectedSupplierId: number | undefined = undefined;

  private readonly ctx = new HttpContext().set(MODULE_ID, 0);

  constructor(private chartService: ChartService, private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<SupplierOption[]>(`${environment.apiGatewayUrl}/api/inventory/suppliers`, { context: this.ctx })
      .subscribe(data => this.suppliers = data);
  }

  ngOnChanges(): void {
    this.loadChart();
  }

  onSupplierChange(): void {
    this.loadChart();
  }

  private loadChart(): void {
    if (!this.financialYear) return;
    this.chartService.getFastMovingItems(this.financialYear, this.selectedSupplierId).subscribe(data => {
      this.chartConfig = {
        type: 'bar',
        data: {
          labels: data.map(d => d.itemName),
          datasets: [
            {
              label: 'Qty Sold',
              data: data.map(d => d.totalQuantitySold),
              backgroundColor: 'rgba(38, 198, 218, 0.8)',
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { beginAtZero: true },
            y: { grid: { display: false } },
          },
        },
      };
    });
  }
}
