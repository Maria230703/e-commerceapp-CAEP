/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/applications/domains/scenarios/states/state.component.activity.ejs */
// @c4-id: 869e658e-7414-041e-26df-67616d557dec (state)
// <custom:imports>
import { Directive, inject } from '@angular/core';
import { Command, CommandManagerService } from '@caep/ng-command-pattern';
import { ActivityDirective, NavigationService } from '@caep/ng-core';
// </custom:imports>
/**
 * Activity directive for the FrameConfigurator Configurator state.
 * Provides composition-based navigation helpers (no inheritance from the state component).
 * Attach via `hostDirectives` in the state component metadata.
 */
@Directive({ selector: '[storefrontCatalogFrameConfiguratorConfiguratorActivity]', exportAs: 'storefrontCatalogFrameConfiguratorConfiguratorActivity' })
export class ConfiguratorActivity extends ActivityDirective {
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
