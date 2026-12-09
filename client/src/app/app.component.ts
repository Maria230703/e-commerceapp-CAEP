/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/app.component.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import { Component, DestroyRef, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationService } from '@caep/ng-core';
import { CaepBaseMessageService, CaepMessageService, CaepToastComponent } from '@caep/ng-ui-kit';
import { ApplicationService } from './services/application.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
// --inject:imports--
// --inject:imports--
@Component({
  // --inject:selector--
  selector: 'eshop-root',
  // --inject:selector--
  imports: [RouterOutlet, CaepToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [
    // --inject:providers--
    // --inject:providers--
  ],
})
export class AppComponent {
  // --inject:appComponent--
  /**
   * Navigation service used for handling navigation within the application.
   * This service is injected here to ensure it is available throughout the application, allowing for consistent navigation handling and state management.
   */
  protected readonly navigationService = inject<NavigationService>(NavigationService);
  // --inject:appComponent--
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _applicationService = inject(ApplicationService);
  private readonly _messageservice = inject(CaepBaseMessageService) as CaepMessageService;
  constructor() {
    this._applicationService.message$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((message) => {
      if (message) {
        if (message.mode !== 'error')
          this._messageservice.showToast(message);
        else
          this._messageservice.showMessage(message);
      }
    });
    this._applicationService.clearMessages$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((key?: string) => {
      if (key)
        this._messageservice.clearMessagesByKey(key);
      else
        this._messageservice.clearMessages();
    });
  }
}
