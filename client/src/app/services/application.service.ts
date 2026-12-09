/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/services/application.service.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
import { Injectable } from "@angular/core";
import { ReplaySubject, Subject } from "rxjs";
import { ApplicationMessage } from "../models/application.types";
@Injectable({ providedIn: "root" })
export class ApplicationService {
  private _messageSubject = new ReplaySubject<ApplicationMessage>();
  private _clearSubject = new Subject<string | undefined>();
  public message$ = this._messageSubject.asObservable();
  public clearMessages$ = this._clearSubject.asObservable();
  constructor() {
  }
  public notifyMessage(
    message: ApplicationMessage | ApplicationMessage[]
  ): void {
    const messages = Array.isArray(message) ? message : [message];
    messages.forEach((msg) => {
      if (msg) {
        this._messageSubject.next(msg);
      } else {
        console.warn("ApplicationService: Attempted to add an empty message");
      }
    });
  }
  public clearMessages(key?: string): void {
    this._clearSubject.next(key);
  }
}
