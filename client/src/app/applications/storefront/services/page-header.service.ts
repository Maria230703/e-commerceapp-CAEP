/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/services/page-header.service.ejs */
// @c4-id: 5b4fd28e-bd71-0b5a-c16e-81b3eca978ee (application)
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
/**
 * Interface for page header configuration
 */
export interface PageHeaderConfig {
  /**
   * Page title
   */
  title?: string;
  /**
   * Page subtitle
   */
  subtitle?: string;
  /**
   * Icon to display in the header
   */
  icon?: {
    /**
     * Icon name/class (e.g., 'pi pi-home')
     */
    name: string;
    /**
     * Style for the icon (e.g., 'font-size: 3rem; color: blue;')
     */
    style?: string;
    /**
     * Position of the icon in the header (start or end)
     */
    position?: 'start' | 'end';
  };
  /**
   * Background graphics for the banner (image URL or path)
   */
  graphics?: string;
  /**
   * Color theme for the header (e.g., 'primary', 'secondary', or custom color value)
   */
  color?: string;
  /**
   * Background image or color
   */
  background?: string;
  /**
   * Overlay configuration (e.g., opacity, color)
   */
  overlay?: string;
  /**
   * Actions/commands available in the header
   */
  actions?: PageHeaderAction[];
  /**
   * Whether to show breadcrumb navigation
   */
  showBreadcrumb?: boolean;
  /**
   * Whether the header is visible
   */
  visible?: boolean;
  /**
   * Optional image to display in the header (e.g., logo URL or path)
   */
  image?: {
    /**
     * Image source URL or path
     */
    src: string;
    /**
     * Alternative text for the image
     */
    alt?: string;
    /**
     * Style for the image (e.g., 'width: 40px; height: 40px;')
     */
    style?: string;
    /**
     * Position of the image in the header (start or end)
     */
    position?: 'start' | 'end';
  }
}
/**
 * Interface for header actions
 */
export interface PageHeaderAction {
  /**
   * identifier for the action
   */
  id: string;
  /**
   * Action label
   */
  label: string;
  /**
   * Icon for the action
   */
  icon?: string;
  /**
   * Callback function when action is clicked
   */
  command: () => void;
  /**
   * Whether the action is disabled
   */
  disabled?: boolean;
  /**
   * Optional properties to pass to the button component (e.g., style, fillMode, badge)
  */
  properties?: { [key: string]: any };
}
/**
 * Service to manage page header configuration
 * Provides reactive state management for page header information
 */
@Injectable({
  providedIn: 'root'
})
export class PageHeaderService {
  private readonly defaultConfig: PageHeaderConfig = {
    visible: true,
    showBreadcrumb: true
  };
  private headerConfigSubject = new BehaviorSubject<PageHeaderConfig>(this.defaultConfig);
  /**
   * Observable stream of header configuration changes
   */
  public headerConfig$: Observable<PageHeaderConfig> = this.headerConfigSubject.asObservable();
  /**
   * Get current header configuration
   */
  public get currentConfig(): PageHeaderConfig {
    return this.headerConfigSubject.value;
  }
  /**
   * Set complete header configuration
   * @param config New header configuration
   */
  public setHeaderConfig(config: PageHeaderConfig): void {
    this.headerConfigSubject.next({
      ...this.defaultConfig,
      ...config
    });
  }
  /**
   * Update specific properties of the header configuration
   * @param config Partial header configuration to merge
   */
  public updateHeaderConfig(config: Partial<PageHeaderConfig>): void {
    this.headerConfigSubject.next({
      ...this.headerConfigSubject.value,
      ...config
    });
  }
  /**
   * Set page title
   * @param title Page title
   */
  public setTitle(title: string): void {
    this.updateHeaderConfig({ title });
  }
  /**
   * Set page subtitle
   * @param subtitle Page subtitle
   */
  public setSubtitle(subtitle: string): void {
    this.updateHeaderConfig({ subtitle });
  }
  /**
   * Set header icon
   * @param name Icon class name (e.g., 'pi pi-home')
   * @param style Optional style for the icon
   * @param position Optional position of the icon (start or end)
   */
  public setIcon(name: string, style?: string, position?: 'start' | 'end'): void {
    this.updateHeaderConfig({
      icon: { name, style, position: position || 'start' }
    });
  }
  /**
   * Set header background graphics
   * @param graphics Background image URL or path
   */
  public setGraphics(graphics: string): void {
    this.updateHeaderConfig({ graphics });
  }
  /**
   * Set header background
   * @param background Background image URL or color
   */
  public setBackground(background: string): void {
    this.updateHeaderConfig({ background });
  }
  /**
   * Configure overlay settings
   * @param overlay Overlay configuration
   */
  public setOverlay(overlay: PageHeaderConfig['overlay']): void {
    this.updateHeaderConfig({ overlay });
  }
  /**
   * Set header actions
   * @param actions Array of actions/commands
   */
  public setActions(actions: PageHeaderAction[]): void {
    this.updateHeaderConfig({ actions });
  }
  /**
   * Set Action properties
   * @param id Action identifier
   * @param properties Partial properties to update for the action
   */
  public setActionProperties(id: string, properties: Partial<PageHeaderAction>): void {
    const actions = (this.currentConfig.actions ?? []).map(action => {
      if (action.id === id) {
        return {
          ...action,
          ...properties
        };
      } else {
        return action;
      }
    });
    this.updateHeaderConfig({ actions });
  }
  /**
   * Disable specific action
   * @param id Action identifier
   */
  public disableAction(id: string): void {
    this.setActionProperties(id, { disabled: true });
  }
  /**
   * Disable all actions
   */
  public disableAllActions(): void {
    const actions = (this.currentConfig.actions ?? []).map(action => ({
      ...action,
      disabled: true
    }));
    this.updateHeaderConfig({ actions });
  }
  /**
   * Enable all actions
   */
  public enableAllActions(): void {
    const actions = (this.currentConfig.actions ?? []).map(action => ({
      ...action,
      disabled: false
    }));
    this.updateHeaderConfig({ actions });
  }
  /**
   * Remove action
   * @param id Action identifier
   */
  public removeAction(id: string): void {
    const actions = (this.currentConfig.actions ?? []).filter(action => action.id !== id);
    this.updateHeaderConfig({ actions });
  }
  /**
   * Add action
   * @param action Action to add
   */
  public addAction(action: PageHeaderAction): void {
    const actions = [...(this.currentConfig.actions ?? []), action];
    this.updateHeaderConfig({ actions });
  }
  /**
   * Show or hide breadcrumb
   * @param show Whether to show breadcrumb
   */
  public setShowBreadcrumb(show: boolean): void {
    this.updateHeaderConfig({ showBreadcrumb: show });
  }
  /**
   * Show or hide the entire header
   * @param visible Whether the header is visible
   */
  public setVisible(visible: boolean): void {
    this.updateHeaderConfig({ visible });
  }
  /**
   * Reset header configuration to default
   */
  public reset(): void {
    this.headerConfigSubject.next({ ...this.defaultConfig });
  }
  /**
   * Clear all header content but keep it visible
   */
  public clear(): void {
    this.headerConfigSubject.next({
      ...this.defaultConfig,
      title: undefined,
      subtitle: undefined,
      graphics: undefined,
      background: undefined,
      actions: []
    });
  }
}
