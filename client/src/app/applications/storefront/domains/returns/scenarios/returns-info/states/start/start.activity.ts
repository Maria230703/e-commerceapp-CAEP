/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 4084abda-4e75-a3d6-876f-4a4fee0b97e3 (state)
import { IInfoQueryParams } from '../info/info.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the ReturnsInfo Start state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontReturnsReturnsInfoStartActivity]', exportAs: 'storefrontReturnsReturnsInfoStartActivity' })
export class StartActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to info state
   */
  @Command({
    id: 'storefront.returns.returns-info.start.go-info',
    description: 'Navigate to info state',
    meta: { family: 'storefront.returns.returns-info' }
  })
  public info(params: { queryParams?: IInfoQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'info', queryParams: params.queryParams, routeParams: params.routeParams }, { replaceUrl: true });
  }
  // <custom:methods>
  // </custom:methods>
}
