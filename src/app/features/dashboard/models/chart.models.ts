export interface IncomeExpenditureMonthDto {
  month: string;
  income: number;
  expenditure: number;
}

export interface MonthlyProfitLossDto {
  month: number;
  year: number;
  label: string;
  revenue: number;
  purchaseCost: number;
  expenditure: number;
  netProfit: number;
}

export interface YoyGrowthDto {
  financialYear: string;
  totalRevenue: number;
  totalOrders: number;
  growthPercent: number;
}

export interface FastMovingItemDto {
  productId: number;
  productName: string;
  categoryName: string;
  supplierId: number;
  supplierName: string;
  totalQtySold: number;
  totalOrders: number;
  totalRevenue: number;
}

export interface SlowMovingItemDto {
  productId: number;
  productName: string;
  categoryName: string;
  currentStock: number;
  totalQtySold: number;
  daysSinceLastSale: number;
}

export interface ExpenditureBreakdownDto {
  expenditureTypeId: number;
  typeName: string;
  totalAmount: number;
  percentage: number;
}

export interface DailyOrderDto {
  day: number;
  month: number;
  year: number;
  label: string;
  totalOrders: number;
  totalRevenue: number;
}

export interface TopSupplierDto {
  supplierId: number;
  supplierName: string;
  totalPurchaseValue: number;
  totalProducts: number;
}

export interface PaymentStatusDto {
  status: string;
  count: number;
  totalAmount: number;
}

export interface SalaryVsOtherDto {
  month: number;
  year: number;
  label: string;
  salaryAmount: number;
  otherAmount: number;
}
