/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 9c6c569a-4fe3-09aa-fc16-d6320f3ac450 (state)
import { ILookupQueryParams } from '../lookup/lookup.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the ReturnRequest Start state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontReturnsReturnRequestStartActivity]', exportAs: 'storefrontReturnsReturnRequestStartActivity' })
export class StartActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to lookup state
   */
  @Command({
    id: 'storefront.returns.return-request.start.go-lookup',
    description: 'Navigate to lookup state',
    meta: { family: 'storefront.returns.return-request' }
  })
  public lookup(params: { queryParams?: ILookupQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'lookup', queryParams: params.queryParams, routeParams: params.routeParams }, { replaceUrl: true });
  }
  // <custom:methods>
  // </custom:methods>
}
