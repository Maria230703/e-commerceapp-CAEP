/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.ejs */
// @c4-id: 445faae4-ad7e-a1e9-6a88-6ed4024f6dff (state)
// --inject:imports--
import { IReturnRequestPayload } from '../../models/payload.interface';
import { ReturnRequestDelegatesService } from '../../services/return-request.delegates';
import { LookupActivity } from './lookup.activity';
// --inject:imports--
import { Component, computed, signal, inject } from '@angular/core';
import { STATE_ACTIVITY, StateComponent, IParamsChange } from '@caep/ng-core';
import { StoreNavigationService } from 'src/app/applications/storefront/services/store-navigation.service';
import { StepsTrackerComponent } from 'src/app/applications/storefront/components/steps-tracker/steps-tracker.component';
import { RETURN_STEPS, LookupErrors, LookupField, lookupErrorMessage, lookupRequest, outcomeOf, searchLabel, validateLookup } from '../../services/return-lookup-logic';
/**
 * State route params interface
 */
export interface ILookupRouteParams {
  // --inject:routeParams--
  // --inject:routeParams--
}
/**
 * State query params interface
 */
export interface ILookupQueryParams { }
@Component({
  standalone: true,
  selector: 'storefront-returns-return-request-lookup',
  imports: [
    // --inject:stateComponentImports--
    // --inject:stateComponentImports--
    StepsTrackerComponent,
  ],
  templateUrl: './lookup.state.html',
  styleUrl: './lookup.state.scss',
  hostDirectives: [{
    // --inject:activityDirective--
    directive: LookupActivity,
    // --inject:activityDirective--
  }],
  providers: [
    // --inject:stateProviders--
    {
      provide: STATE_ACTIVITY, useExisting: LookupActivity,
    },
    // --inject:stateProviders--
  ]
})
export class LookupComponent extends StateComponent<IReturnRequestPayload, ILookupRouteParams, ILookupQueryParams, ReturnRequestDelegatesService, LookupActivity> {
  // --inject:stateProperties--
  // --inject:stateProperties--
  private readonly storeNavigation = inject(StoreNavigationService);

  /** §REQ:RTRN-RTRN-RQST-97GJWS Names of the four steps. */
  protected readonly steps = RETURN_STEPS;
  /** Order number typed by the customer. */
  protected readonly orderNumber = signal('');
  /** Email typed by the customer. */
  protected readonly email = signal('');
  /** Messages by field. */
  protected readonly errors = signal<LookupErrors>({});
  /** Message shown under the two fields for a wrong pair, an order that cannot be returned or a server error. */
  protected readonly formMessage = signal('');
  /** True when the message belongs to both fields (wrong pair). */
  protected readonly pairInvalid = signal(false);
  /** True while the search is going. */
  protected readonly busy = signal(false);
  /** §REQ:RTRN-RTRN-RQST-6GUDEJ Text of the search button. */
  protected readonly label = computed(() => searchLabel(this.busy()));
  /** Status line of the found order. */
  protected readonly statusLine = signal('');
  /** True when a return can be requested for the found order. */
  protected readonly canContinue = signal(false);

  /** §REQ:RTRN-RTRN-RQST-7PV4Z4 Back to the catalogue. */
  protected onBack(): void {
    void this.storeNavigation.toCatalog();
  }

  /** §REQ:RTRN-RTRN-RQST-5RU7EQ Stores what is typed and drops the result of an earlier search. */
  protected onType(field: LookupField, value: string): void {
    (field === 'orderNumber' ? this.orderNumber : this.email).set(value);
    this.statusLine.set('');
    this.canContinue.set(false);
  }

  private focusField(field: LookupField): void {
    setTimeout(() => document.getElementById(field === 'orderNumber' ? 'return-order-number' : 'return-email')?.focus());
  }

  /**
   * §REQ:RTRN-RTRN-RQST-5RU7EQ §REQ:RTRN-RTRN-RQST-7TRPUE §REQ:RTRN-RTRN-RQST-6GUDEJ §REQ:RTRN-RTRN-RQST-6UYDME §REQ:RTRN-RTRN-RQST-4BW6SC
   * §REQ:RTRN-RTRN-RQST-42NKA3 §REQ:RTRN-RTRN-RQST-7NJWSG Searches the order once, with the trimmed values in the POST body.
   */
  protected async onSearch(event: Event): Promise<void> {
    event.preventDefault();
    if (this.busy()) {
      return;
    }
    this.formMessage.set('');
    this.pairInvalid.set(false);
    this.statusLine.set('');
    this.canContinue.set(false);
    const errors = validateLookup(this.orderNumber(), this.email());
    this.errors.set(errors);
    const first: LookupField | undefined = errors.orderNumber ? 'orderNumber' : errors.email ? 'email' : undefined;
    if (first) {
      this.focusField(first);
      return;
    }
    this.busy.set(true);
    const request = lookupRequest(this.orderNumber(), this.email());
    try {
      const response = await this.delegates.returns.findOrderForReturnAsync(request.orderNumber, request.email);
      const outcome = outcomeOf(response.order);
      this.statusLine.set(outcome.line);
      this.canContinue.set(outcome.canContinue);
      this.formMessage.set(outcome.message);
    } catch (error) {
      const failure = lookupErrorMessage(error);
      this.formMessage.set(failure.message);
      if (failure.kind === 'not-found') {
        this.pairInvalid.set(true);
        this.focusField('orderNumber');
      }
    } finally {
      this.busy.set(false);
    }
  }

  /** §REQ:RTRN-RTRN-RQST-6UYDME Goes on to "Scegli gli articoli". */
  protected async onContinue(): Promise<void> {
    await this.activity?.items();
  }

  protected override async onInit(routeParams?: ILookupRouteParams, queryParams?: ILookupQueryParams) {
    // --inject:onInit--
    super.onInit(routeParams, queryParams);
    // --inject:onInit--
    // Insert here some initialization logic
  }
  protected override async onDestroy() {
    super.onDestroy();
    // Insert here some cleanup logic
  }
  protected override async onParamsChange(change: IParamsChange<ILookupRouteParams, ILookupQueryParams>) {
    super.onParamsChange(change);
  }
}
