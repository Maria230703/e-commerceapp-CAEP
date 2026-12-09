/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/enum.ejs */
// @c4-id: 0d8be666-2e01-b62c-73af-a88a9f297d0d (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
// --inject:USING--
using System;

namespace EShop.Store.Orders.Domain.Model
{
  /// <summary>
  /// The values of OrderStatus.
  /// </summary>
  public enum OrderStatus
  {
    // --inject:ENUMERATOR_VALUES--
    /// <summary>
    /// Confirmed
    /// </summary>
    Confirmed,
    /// <summary>
    /// AwaitingPayment
    /// </summary>
    AwaitingPayment
    // --inject:ENUMERATOR_VALUES--
  }
}

/* #end-template microservice-root/domain/model/enum.ejs */
