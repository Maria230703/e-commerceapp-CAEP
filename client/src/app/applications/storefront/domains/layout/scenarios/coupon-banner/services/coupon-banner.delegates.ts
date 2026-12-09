/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/delegates.ejs */
// @c4-id: b3aacce7-2f5b-c49d-213c-ba1f9a77823f (scenario)
import { LayoutDelegatesService } from '../../../services/layout.delegates';
// <custom:imports>
import { Injectable, inject } from '@angular/core';
// </custom:imports>
/**
 * Base Delegates service for the CouponBanner scenario
 */
@Injectable()
export class CouponBannerDelegatesService extends LayoutDelegatesService {
  // <custom:properties>
  // </custom:properties>
  constructor() {
    super();
    // <custom:constructorLogic>
    // </custom:constructorLogic>
    this.setBaseUrl('/api/coupon-banner', 'scenario');
  }
  // <custom:methods>
  // </custom:methods>
}
