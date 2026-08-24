import { createAction, createFeatureSelector, createReducer, createSelector, on, props } from '@ngrx/store';
import { TenantTheme } from '../../core/models/app.models';

// State
export interface TenantState {
  theme: TenantTheme | null;
}
const initialState: TenantState = { theme: null };

// Actions
export const setTenantTheme = createAction('[Tenant] Set Theme', props<{ theme: TenantTheme }>());

// Reducer
export const tenantReducer = createReducer(
  initialState,
  on(setTenantTheme, (state, { theme }) => ({ ...state, theme })),
);

// Selectors
export const selectTenantState = createFeatureSelector<TenantState>('tenant');
export const selectTheme = createSelector(selectTenantState, s => s.theme);
export const selectIsOrganisation = createSelector(selectTenantState, s => s.theme?.appType === 'organisation');
export const selectPrimaryColour = createSelector(selectTenantState, s => s.theme?.primaryColour ?? '#1976d2');
