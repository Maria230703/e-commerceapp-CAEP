/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 445faae4-ad7e-a1e9-6a88-6ed4024f6dff (state)
import { IItemsQueryParams } from '../items/items.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the ReturnRequest Lookup state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontReturnsReturnRequestLookupActivity]', exportAs: 'storefrontReturnsReturnRequestLookupActivity' })
export class LookupActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to items state
   */
  @Command({
    id: 'storefront.returns.return-request.lookup.go-items',
    description: 'Navigate to items state',
    meta: { family: 'storefront.returns.return-request' }
  })
  public items(params: { queryParams?: IItemsQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'items', queryParams: params.queryParams, routeParams: params.routeParams });
  }
  /**
   * Navigate back to the previous state
   */
  @Command({
    id: 'back',
    description: 'Navigate back to the previous state',
  })
  public back(): void {
    this.navigation.return();
  }
  // <custom:methods>
  // </custom:methods>
}
