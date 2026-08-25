import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { MODULE_ID } from '../../core/interceptors/gateway.interceptor';
import { environment } from '../../../environments/environment';

interface Order {
  id: number; orderNumber: string; orderDate: string;
  finalAmount: number; paymentStatus: string; purchaserId: number | null;
}

@Component({
  selector: 'app-orders',
  standalone: false,
  template: `
    <div class="page-header">
      <h2>Orders</h2>
      <button mat-raised-button color="primary" (click)="newOrder()">+ New Order</button>
    </div>
    <mat-card>
      <table mat-table [dataSource]="orders" class="full-width">
        <ng-container matColumnDef="orderNumber">
          <th mat-header-cell *matHeaderCellDef>Order #</th>
          <td mat-cell *matCellDef="let o">{{ o.orderNumber }}</td>
        </ng-container>
        <ng-container matColumnDef="orderDate">
          <th mat-header-cell *matHeaderCellDef>Date</th>
          <td mat-cell *matCellDef="let o">{{ o.orderDate | date:'dd MMM yyyy' }}</td>
        </ng-container>
        <ng-container matColumnDef="purchaserName">
          <th mat-header-cell *matHeaderCellDef>Customer</th>
          <td mat-cell *matCellDef="let o">{{ o.purchaserId ?? 'Walk-in' }}</td>
        </ng-container>
        <ng-container matColumnDef="finalAmount">
          <th mat-header-cell *matHeaderCellDef>Amount</th>
          <td mat-cell *matCellDef="let o">₹{{ o.finalAmount | number }}</td>
        </ng-container>
        <ng-container matColumnDef="paymentStatus">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let o">
            <mat-chip [color]="o.paymentStatus === 'Paid' ? 'primary' : 'warn'" highlighted>
              {{ o.paymentStatus }}
            </mat-chip>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns;"></tr>
      </table>
      <mat-paginator [pageSize]="20" showFirstLastButtons></mat-paginator>
    </mat-card>
  `,
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  columns = ['orderNumber', 'orderDate', 'purchaserName', 'finalAmount', 'paymentStatus'];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Order[]>(
      `${environment.apiGatewayUrl}/api/order`,
      { context: new HttpContext().set(MODULE_ID, environment.moduleIds.order) }
    ).subscribe(data => this.orders = data);
  }

  newOrder(): void { /* TODO: open order creation dialog */ }
}
