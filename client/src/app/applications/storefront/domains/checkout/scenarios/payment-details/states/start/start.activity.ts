/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 319d2033-dcf5-49f3-5b8c-ee3042b50204 (state)
import { IDetailsQueryParams } from '../details/details.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the PaymentDetails Start state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCheckoutPaymentDetailsStartActivity]', exportAs: 'storefrontCheckoutPaymentDetailsStartActivity' })
export class StartActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to details state
   */
  @Command({
    id: 'storefront.checkout.payment-details.start.go-details',
    description: 'Navigate to details state',
    meta: { family: 'storefront.checkout.payment-details' }
  })
  public details(params: { queryParams?: IDetailsQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'details', queryParams: params.queryParams, routeParams: params.routeParams }, { replaceUrl: true });
  }
  // <custom:methods>
  // </custom:methods>
}
