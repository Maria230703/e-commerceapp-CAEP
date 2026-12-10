/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
// @c4-id: a3a32dfe-1b53-befe-bebe-e309a58adc07 (domain-service)
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
// --inject:using--
using EShop.Store.Orders.Dto;
// --inject:using--
namespace EShop.Store.Orders.Application.Abstractions.Services
{
  // --inject:RESPONSES--
  // --inject:RESPONSES--
  // --inject:SERVICE_NAME--
  public interface IReturnService
  // --inject:SERVICE_NAME--
  {
    // --inject:METHODS--
    // @c4-id: 4240c721-5e7f-b791-151d-15b25c26b2ad (method)
    /// <summary>
    /// Finds the order with that number and email (email compared without case or spaces) and tells whether a return can be requested: 14 days from the order date and not awaiting payment. Any mismatch gives the same generic error.
    /// </summary>
    /// <param name="orderNumber">Order number typed by the customer</param>
    /// <param name="email">Email used for the purchase</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<ReturnLookup> FindOrderForReturn(string orderNumber, string email, CancellationToken cancellationToken);

    // --inject:METHODS--
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
