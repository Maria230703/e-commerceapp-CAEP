/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/components/page-header/page-header.component.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { Component, OnInit, Input, inject, DestroyRef, ViewEncapsulation, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { CaepBannerComponent, CaepButtonComponent, CaepIconComponent, CaepHorizontalLayoutComponent } from '@caep/ng-ui-kit';
import { ShellBreadcrumbComponent } from '@caep/ng-shell';
import { PageHeaderConfig, PageHeaderService } from '../../services/page-header.service';
/**
 * PageHeaderComponent - A flexible and reactive page header component
 *
 * This component displays page header information including title, subtitle,
 * icon, background graphics, overlay, actions, and breadcrumb navigation.
 *
 * Usage:
 * 1. In shell or page template: <eshop-page-header />
 * 2. In component: inject(PageHeaderService).setHeaderConfig({ title: 'My Page' })
 * 3. To hide: pageHeaderService.setVisible(false)
 *
 * @example
 * // In your page component
 * import { inject } from '@angular/core';
 * import { PageHeaderService } from './services/page-header.service';
 *
 * export class MyPageComponent {
 *   private pageHeader = inject(PageHeaderService);
 *
 *   ngOnInit() {
 *     this.pageHeader.setHeaderConfig({
 *       title: 'Dashboard',
 *       subtitle: 'Welcome back!',
 *       icon: 'pi pi-home',
 *       graphics: '/assets/banner-bg.jpg',
 *       showBreadcrumb: true,
 *       actions: [
 *         { label: 'Refresh', icon: 'pi pi-refresh', command: () => this.refresh() }
 *       ]
 *     });
 *   }
 * }
 */
@Component({
  selector: 'eshop-page-header',
  standalone: true,
  imports: [
    CaepBannerComponent,
    CaepButtonComponent,
    CaepIconComponent,
    CaepHorizontalLayoutComponent,
    ShellBreadcrumbComponent
  ],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.page-header--slim]': 'isSlim()',
    '[class.page-header]': 'true',
    '[class.page-header--empty]': '!hasContent',
  }
})
export class PageHeaderComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private pageHeaderService = inject(PageHeaderService);
  private router = inject(Router);
  /**
   * Optional local configuration that overrides the service
   * Use this when you need a static header that doesn't use the service
   */
  @Input() config?: PageHeaderConfig;
  /**
   * Current header configuration (from service or input)
   */
  protected headerConfig: PageHeaderConfig = {};
  /**
   * Signal to track slim mode state
   */
  protected isSlim = signal(false);
  /**
   * Local storage key for toolbar mode
   */
  private readonly STORAGE_KEY = 'caep-toolbar-mode';
  constructor() {
    // Restore slim mode from localStorage
    this.restoreSlimModeFromStorage();
    // Track URL changes and reset header only when navigating to a new page (not on same page updates)
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((event: NavigationEnd) => {
        this.pageHeaderService.reset();
      });
  }
  /**
   * Initialize component and subscribe to header configuration changes
   */
  public ngOnInit(): void {
    // If config is provided as input, use it directly
    if (this.config) {
      this.headerConfig = this.config;
    } else {
      // Otherwise, subscribe to service changes
      this.pageHeaderService.headerConfig$
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(config => {
          this.headerConfig = config;
        });
    }
  }
  /**
   * Execute action command
   * @param action Action to execute
   */
  protected executeAction(action: any): void {
    if (action.command && !action.disabled) {
      action.command();
    }
  }
  /**
   * Get overlay value with default fallback
   */
  protected get overlayValue(): string {
    return this.headerConfig.overlay || 'linear-gradient(to right, light-dark(rgba(20,25,48, 0.3), rgba(200,200,200, 0.2)), rgba(20,25,48, 0))';
  }
  /**
   * Check if header should be visible
   */
  protected get isVisible(): boolean {
    return this.headerConfig.visible !== false;
  }
  /**
   * Check if breadcrumb should be shown
   */
  protected get showBreadcrumb(): boolean {
    return this.headerConfig.showBreadcrumb === true;
  }
  /**
   * Check if header has any content to display
   */
  protected get hasContent(): boolean {
    return !!(
      this.headerConfig.title ||
      this.headerConfig.subtitle ||
      this.headerConfig.icon?.name ||
      this.headerConfig.image?.src ||
      this.headerConfig.graphics ||
      (this.headerConfig.actions && this.headerConfig.actions.length > 0)
    );
  }
  /**
   * Toggle between slim and full header modes
   */
  protected toggleSlimMode(): void {
    this.isSlim.update(value => !value);
    this.saveSlimModeToStorage();
  }
  /**
   * Save slim mode state to local storage
   */
  private saveSlimModeToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, this.isSlim() ? 'slim' : 'normal');
    } catch (error) {
      console.warn('Failed to save toolbar mode to local storage:', error);
    }
  }
  /**
   * Restore slim mode state from local storage
   */
  private restoreSlimModeFromStorage(): void {
    try {
      const savedMode = localStorage.getItem(this.STORAGE_KEY);
      if (savedMode === 'slim') {
        this.isSlim.set(true);
      } else if (savedMode === 'normal') {
        this.isSlim.set(false);
      }
    } catch (error) {
      console.warn('Failed to restore toolbar mode from local storage:', error);
    }
  }
  /**
   * Get the appropriate chevron icon based on slim state
   */
  protected get chevronIcon(): string {
    return this.isSlim() ? 'chevron-down' : 'chevron-up';
  }
}
