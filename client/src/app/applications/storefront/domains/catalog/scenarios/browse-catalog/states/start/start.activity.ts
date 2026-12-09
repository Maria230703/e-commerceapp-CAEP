/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 835042bb-ccc6-7642-a331-f6a0dabe5c88 (state)
import { ICatalogQueryParams } from '../catalog/catalog.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the BrowseCatalog Start state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCatalogBrowseCatalogStartActivity]', exportAs: 'storefrontCatalogBrowseCatalogStartActivity' })
export class StartActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to catalog state
   */
  @Command({
    id: 'storefront.catalog.browse-catalog.start.go-catalog',
    description: 'Navigate to catalog state',
    meta: { family: 'storefront.catalog.browse-catalog' }
  })
  public catalog(params: { queryParams?: ICatalogQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'catalog', queryParams: params.queryParams, routeParams: params.routeParams }, { replaceUrl: true });
  }
  // <custom:methods>
  // </custom:methods>
}
