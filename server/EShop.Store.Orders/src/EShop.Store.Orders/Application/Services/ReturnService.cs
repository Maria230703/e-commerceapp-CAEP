/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: a3a32dfe-1b53-befe-bebe-e309a58adc07 (domain-service)
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EShop.Store.Orders.Application.Abstractions.Services;
using CodeArchitects.Platform.Data.Tracking;
using EShop.Store.Orders.Dto;
using System.Threading;
using CodeArchitects.Platform.Data;
using EShop.Store.Orders.Domain.Repositories;
// <custom:using>
using System;
using EShop.Store.Orders.Domain.Exceptions;
// </custom:using>
namespace EShop.Store.Orders.Application.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ReturnService : IReturnService
  {
    // <custom:parameters>
    private readonly IOrderRepository _orders;
    private readonly TimeProvider _clock;
    // </custom:parameters>
    public ReturnService(
    // <custom:constructorParameters>
    IOrderRepository orders,
    TimeProvider? clock = null
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      _orders = orders;
      _clock = clock ?? TimeProvider.System;
      // </custom:constructorBody>
    }

    // @c4-id: 4240c721-5e7f-b791-151d-15b25c26b2ad (method)
    /// <inheritdoc />
    public async Task<ReturnLookup> FindOrderForReturn(string orderNumber, string email, CancellationToken cancellationToken)
    {
      // <custom:FindOrderForReturn>
      // Requirements: §REQ:ORDR-RTRN-LKP-33MYFQ, §REQ:ORDR-RTRN-LKP-33GRBG, §REQ:ORDR-RTRN-LKP-4K6BBP.
      string number = (orderNumber ?? string.Empty).Trim().ToUpperInvariant();
      string wantedEmail = (email ?? string.Empty).Trim().ToLowerInvariant();
      if (number.Length == 0 || wantedEmail.Length == 0)
      {
        throw new ReturnOrderNotFoundException();
      }

      Domain.Model.Order? order = await _orders.FindByNumberAsync(number, cancellationToken);
      if (order is null || order.Email.Trim().ToLowerInvariant() != wantedEmail)
      {
        throw new ReturnOrderNotFoundException();
      }

      // A return is allowed 14 days from the order date, never for an order still awaiting payment.
      string? reason = null;
      if (order.Status == Domain.Model.OrderStatus.AwaitingPayment)
      {
        reason = "unpaid";
      }
      else if (order.CreatedAt is DateTime created && _clock.GetUtcNow().UtcDateTime - created > TimeSpan.FromDays(14))
      {
        reason = "expired";
      }

      return new ReturnLookup
      {
        Number = order.Number,
        Status = order.Status == Domain.Model.OrderStatus.Confirmed ? Dto.OrderStatus.Confirmed : Dto.OrderStatus.AwaitingPayment,
        Eligible = reason is null,
        IneligibleReason = reason,
      };
      // </custom:FindOrderForReturn>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
