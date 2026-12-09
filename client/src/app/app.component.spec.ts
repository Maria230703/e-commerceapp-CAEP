/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/app.component.spec.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import { AppComponent } from './app.component';
// --inject:imports--
import { TestBed } from '@angular/core/testing';
// --inject:imports--
describe('AppComponent', () => {
  // --inject:describe--
  // --inject:describe--
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        // --inject:appComponentImports--
        // --inject:appComponentImports--
      ],
      // --inject:module--
      // --inject:module--
    }).compileComponents();
  });
  it('should create the app', () => {
    expect(true).toBeTruthy();
  });
  // --inject:appComponentSpec--
  // --inject:appComponentSpec--
});
