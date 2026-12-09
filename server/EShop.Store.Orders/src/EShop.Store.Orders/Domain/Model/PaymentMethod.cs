/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/enum.ejs */
// @c4-id: b073d7f4-7026-6f9b-1203-de5a7f24f5be (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
// --inject:USING--
using System;

namespace EShop.Store.Orders.Domain.Model
{
  /// <summary>
  /// The values of PaymentMethod.
  /// </summary>
  public enum PaymentMethod
  {
    // --inject:ENUMERATOR_VALUES--
    /// <summary>
    /// Card
    /// </summary>
    Card,
    /// <summary>
    /// Paypal
    /// </summary>
    Paypal,
    /// <summary>
    /// BankTransfer
    /// </summary>
    BankTransfer
    // --inject:ENUMERATOR_VALUES--
  }
}

/* #end-template microservice-root/domain/model/enum.ejs */
