export interface IncomeExpenditureMonthDto {
  month: string;
  income: number;
  expenditure: number;
}

export interface MonthlyProfitLossDto {
  month: string;
  profit: number;
  loss: number;
}

export interface YoyGrowthDto {
  month: string;
  currentYear: number;
  previousYear: number;
}

export interface FastMovingItemDto {
  itemName: string;
  totalQuantitySold: number;
  supplierId?: number;
}

export interface SlowMovingItemDto {
  itemName: string;
  daysSinceLastSale: number;
}

export interface ExpenditureBreakdownDto {
  category: string;
  amount: number;
}

export interface DailyOrderDto {
  date: string;
  orderCount: number;
  totalValue: number;
}

export interface TopSupplierDto {
  supplierName: string;
  totalPurchaseValue: number;
}

export interface PaymentStatusDto {
  status: string;
  count: number;
}

export interface SalaryVsOtherDto {
  month: string;
  salary: number;
  other: number;
}
