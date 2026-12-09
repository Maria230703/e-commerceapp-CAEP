/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 9145cfb6-b851-7c1a-28ec-da3e0ebec510 (state)
import { IPaypalApprovalQueryParams } from '../paypal-approval/paypal-approval.state';
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the PaymentDetails Details state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCheckoutPaymentDetailsDetailsActivity]', exportAs: 'storefrontCheckoutPaymentDetailsDetailsActivity' })
export class DetailsActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
  /**
   * Navigate to paypal-approval state
   */
  @Command({
    id: 'storefront.checkout.payment-details.details.go-paypal-approval',
    description: 'Navigate to paypal-approval state',
    meta: { family: 'storefront.checkout.payment-details' }
  })
  public paypalApproval(params: { queryParams?: IPaypalApprovalQueryParams, routeParams?: any[] } = {}): Promise<boolean> {
    return this.navigation.navigate({ state: 'paypal-approval', queryParams: params.queryParams, routeParams: params.routeParams });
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
