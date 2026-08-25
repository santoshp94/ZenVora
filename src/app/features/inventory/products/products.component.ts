import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { MODULE_ID } from '../../../core/interceptors/gateway.interceptor';
import { environment } from '../../../../environments/environment';

interface Product {
  id: number; productName: string; sku: string | null;
  quantity: number; unit: string; sellingPrice: number; isActive: boolean;
}

@Component({
  selector: 'app-products',
  standalone: false,
  template: `
    <div class="page-header">
      <h2>Products</h2>
      <button mat-raised-button color="primary" (click)="openForm()">+ Add Product</button>
    </div>
    <mat-card>
      <table mat-table [dataSource]="products" class="full-width">
        <ng-container matColumnDef="productName">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let p">{{ p.productName }}</td>
        </ng-container>
        <ng-container matColumnDef="sku">
          <th mat-header-cell *matHeaderCellDef>SKU</th>
          <td mat-cell *matCellDef="let p">{{ p.sku }}</td>
        </ng-container>
        <ng-container matColumnDef="quantity">
          <th mat-header-cell *matHeaderCellDef>Stock</th>
          <td mat-cell *matCellDef="let p">{{ p.quantity }} {{ p.unit }}</td>
        </ng-container>
        <ng-container matColumnDef="sellingPrice">
          <th mat-header-cell *matHeaderCellDef>Price</th>
          <td mat-cell *matCellDef="let p">₹{{ p.sellingPrice }}</td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef></th>
          <td mat-cell *matCellDef="let p">
            <button mat-icon-button (click)="edit(p)"><mat-icon>edit</mat-icon></button>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns;"></tr>
      </table>
      <mat-paginator [pageSize]="20" showFirstLastButtons></mat-paginator>
    </mat-card>
  `,
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  columns = ['productName', 'sku', 'quantity', 'sellingPrice', 'actions'];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Product[]>(
      `${environment.apiGatewayUrl}/api/inventory/products`,
      { context: new HttpContext().set(MODULE_ID, environment.moduleIds.inventory) }
    ).subscribe(data => this.products = data);
  }

  openForm(): void { /* TODO: open dialog */ }
  edit(product: Product): void { /* TODO: open edit dialog */ }
}
