import { Injectable } from '@angular/core';

export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  icon?: string;
  url?: string;
  classes?: string;
  hidden?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  badge?: { title: string; type: string };
  children?: NavigationItem[];
  requiredRole?: string;
}

const NavigationItems: NavigationItem[] = [
  {
    id: 'main',
    title: 'Main',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      {
        id: 'dashboard',
        title: 'Dashboard',
        type: 'item',
        url: '/app/dashboard',
        classes: 'nav-item',
        icon: 'feather icon-home',
      },
    ],
  },
  {
    id: 'inventory-group',
    title: 'Inventory',
    type: 'group',
    icon: 'feather icon-layers',
    children: [
      {
        id: 'inventory',
        title: 'Inventory',
        type: 'collapse',
        icon: 'feather icon-package',
        children: [
          { id: 'products',   title: 'Products',   type: 'item', url: '/app/inventory/products' },
          { id: 'categories', title: 'Categories', type: 'item', url: '/app/inventory/categories' },
          { id: 'suppliers',  title: 'Suppliers',  type: 'item', url: '/app/inventory/suppliers' },
          { id: 'purchasers', title: 'Purchasers', type: 'item', url: '/app/inventory/purchasers' },
        ],
      },
      {
        id: 'orders',
        title: 'Orders',
        type: 'item',
        url: '/app/orders',
        classes: 'nav-item',
        icon: 'feather icon-shopping-cart',
      },
    ],
  },
  {
    id: 'finance-group',
    title: 'Finance',
    type: 'group',
    icon: 'feather icon-dollar-sign',
    children: [
      {
        id: 'expenditure',
        title: 'Expenditure',
        type: 'item',
        url: '/app/expenditure',
        classes: 'nav-item',
        icon: 'feather icon-credit-card',
        requiredRole: 'Admin',
      },
      {
        id: 'reporting',
        title: 'Reports',
        type: 'item',
        url: '/app/reporting',
        classes: 'nav-item',
        icon: 'feather icon-bar-chart-2',
        requiredRole: 'Manager',
      },
    ],
  },
  {
    id: 'admin-group',
    title: 'Administration',
    type: 'group',
    icon: 'feather icon-settings',
    children: [
      {
        id: 'members',
        title: 'Members',
        type: 'collapse',
        icon: 'feather icon-users',
        requiredRole: 'Admin',
        children: [
          { id: 'users', title: 'Users', type: 'item', url: '/app/member/users' },
          { id: 'roles', title: 'Roles', type: 'item', url: '/app/member/roles' },
          { id: 'plans', title: 'Plans', type: 'item', url: '/app/member/plans' },
        ],
      },
    ],
  },
];

const ROLE_LEVEL: Record<string, number> = { SuperAdmin: 4, Admin: 3, Manager: 2, Employee: 1 };

@Injectable({ providedIn: 'root' })
export class NavigationService {
  get(roleName?: string): NavigationItem[] {
    const level = ROLE_LEVEL[roleName ?? 'Employee'] ?? 1;
    return this.filterByRole(NavigationItems, level);
  }

  private filterByRole(items: NavigationItem[], level: number): NavigationItem[] {
    return items
      .filter(item => !item.requiredRole || level >= (ROLE_LEVEL[item.requiredRole] ?? 1))
      .map(item => ({
        ...item,
        children: item.children ? this.filterByRole(item.children, level) : undefined,
      }));
  }
}
