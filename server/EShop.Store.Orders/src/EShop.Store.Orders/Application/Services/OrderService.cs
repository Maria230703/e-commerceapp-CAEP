/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: 293ee5c7-88da-9556-bb12-1387715017d0 (domain-service)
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
using EShop.Store.Orders.Domain.Services;
using EShop.Store.Orders.Infrastructure.Services;
// </custom:using>
namespace EShop.Store.Orders.Application.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class OrderService : IOrderService
  {
    // <custom:parameters>
    private const int MinQuantity = 1;
    private const int MaxQuantity = 100;
    private readonly ICatalogClientService _catalogClient;
    private readonly IOrderRulesService _rules;
    // </custom:parameters>
    public OrderService(
    // <custom:constructorParameters>
    ICatalogClientService catalogClient,
    IOrderRulesService rules
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      _catalogClient = catalogClient;
      _rules = rules;
      // </custom:constructorBody>
    }

    // @c4-id: dbf235d6-790d-56a2-48d1-f58f4745c070 (method)
    /// <inheritdoc />
    public async Task<CouponInfo> GetCouponInfo(CancellationToken cancellationToken)
    {
      // <custom:GetCouponInfo>
      throw new NotImplementedException();
      // </custom:GetCouponInfo>
    }

    // @c4-id: 62e4081e-263b-f751-f45b-0fd84cdf0732 (method)
    /// <inheritdoc />
    public async Task<OrderConfirmation> PlaceOrder(IEnumerable<OrderLineInput> lines, ShippingAddress address, PaymentMethod paymentMethod, string? couponCode, CardDetails? card, CancellationToken cancellationToken)
    {
      // <custom:PlaceOrder>
      throw new NotImplementedException();
      // </custom:PlaceOrder>
    }

    // @c4-id: 60d26a3a-f808-88bf-5579-3b48660fc1d6 (method)
    /// <inheritdoc />
    public async Task<Quote> QuoteOrder(IEnumerable<OrderLineInput> lines, string? couponCode, CancellationToken cancellationToken)
    {
      // <custom:QuoteOrder>
      // Requirements: §REQ:ORDR-ORDR-RLS-2P3MWS, §REQ:ORDR-ORDR-RLS-2KDT4R, §REQ:ORDR-CTLG-CLNT-93A8J3.
      List<OrderLineInput> inputs = lines.ToList();
      if (inputs.Count == 0)
      {
        return new Quote();
      }

      OrderLineInput? invalid = inputs.FirstOrDefault(l => l.Quantity < MinQuantity || l.Quantity > MaxQuantity);
      if (invalid != null)
      {
        throw new InvalidOrderLineException("Quantità non valida");
      }

      var items = new List<OrderItem>();
      foreach (OrderLineInput line in inputs)
      {
        items.Add(await _catalogClient.PriceLine(line.ProductSlug, line.Quantity, cancellationToken));
      }

      return _rules.CalculateQuote(items, couponCode);
      // </custom:QuoteOrder>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
