/**
 * AppConfig — master theme configuration.
 *
 * Per-organisation customisation strategy:
 *  - Each org is hosted at its own subdomain / path.
 *  - TenantConfigService loads org-specific overrides from the API and calls
 *    AppConfig.applyOrgTheme(overrides) once on bootstrap.
 *  - All layout components read from AppConfig.config at runtime, so a single
 *    call is enough to restyle the entire shell without touching any component.
 *
 * Fields that are safe to override per-org:
 *   primaryColor, layoutType, headerBackColor, logoUrl, appName
 */
export interface OrgThemeOverrides {
  primaryColor?: string;       // e.g. '#e74c3c'
  layoutType?: 'menu-dark' | 'menu-light' | 'dark';
  headerBackColor?: 'header-blue' | 'header-red' | 'header-purple' | 'header-info' | 'header-green' | 'header-dark';
  logoUrl?: string;
  appName?: string;
}

export class AppConfig {
  static config = {
    layout: 'vertical' as 'vertical' | 'horizontal',
    subLayout: '' as '' | 'horizontal-2',
    collapseMenu: false,
    layoutType: 'menu-dark' as 'menu-dark' | 'menu-light' | 'dark',
    headerBackColor: 'header-dark' as string,
    navFixedLayout: true,
    headerFixedLayout: true,
    rtlLayout: false,
    boxLayout: false,
    // Org-level branding (populated by TenantConfigService)
    logoUrl: '' as string,
    appName: 'InventoryMS' as string,
  };

  /** Called once by TenantConfigService after loading org config from API. */
  static applyOrgTheme(overrides: OrgThemeOverrides): void {
    if (overrides.layoutType)    AppConfig.config.layoutType    = overrides.layoutType;
    if (overrides.headerBackColor) AppConfig.config.headerBackColor = overrides.headerBackColor;
    if (overrides.logoUrl)       AppConfig.config.logoUrl       = overrides.logoUrl;
    if (overrides.appName)       AppConfig.config.appName       = overrides.appName;

    if (overrides.primaryColor) {
      document.documentElement.style.setProperty('--pcoded-primary', overrides.primaryColor);
    }
  }
}
