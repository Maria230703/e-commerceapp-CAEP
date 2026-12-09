/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 90f61fac-1e1f-aab4-a5ac-0b64014d8311 (state)
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the BrowseCatalog Catalog state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCatalogBrowseCatalogCatalogActivity]', exportAs: 'storefrontCatalogBrowseCatalogCatalogActivity' })
export class CatalogActivity extends ActivityDirective {
  // <custom:fields>
  // </custom:fields>
  /**
   * Command manager (auto used for @Command registration on subclasses)
   */
  private readonly _commandManager = inject(CommandManagerService, { optional: true });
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
