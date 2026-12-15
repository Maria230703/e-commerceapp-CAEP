/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 94e7856b-2956-fc0f-11cb-1ab473d13f54 (state)
import { IConfiguratorQueryParams } from '../configurator/configurator.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the FrameConfigurator Start state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCatalogFrameConfiguratorStartActivity]', exportAs: 'storefrontCatalogFrameConfiguratorStartActivity' })
export class StartActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to configurator state
   */
  @Command({
    id: 'storefront.catalog.frame-configurator.start.go-configurator',
    description: 'Navigate to configurator state',
    meta: { family: 'storefront.catalog.frame-configurator' }
  })
  public configurator(params: { queryParams?: IConfiguratorQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'configurator', queryParams: params.queryParams, routeParams: params.routeParams }, { replaceUrl: true });
  }
  // <custom:methods>
  // </custom:methods>
}
