/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/controller/controller.ejs */
// @c4-id: 5244153f-7d4f-60ed-81d7-a8302aba2c3e (controller)
using MapsterMapper;
using EShop.Store.Orders.Dto.OrderEnvelopes;
using EShop.Store.Orders.Dto;
using CodeArchitects.Platform.Common.Collections;
using Microsoft.AspNetCore.Mvc;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using EShop.Store.Orders.Domain.Services;
// <custom:using>
using System;
using EShop.Store.Orders.Application.Abstractions.Services;
using EShop.Store.Orders.Domain.Exceptions;
using Microsoft.AspNetCore.Http;
// </custom:using>
namespace EShop.Store.Orders.Controllers
{
  [ApiController]
  [Route("api/eshop/store/orders/order")]
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class OrderController : ControllerBase
  {
    private readonly IMapper _mapper;
    // <custom:parameters>
    private readonly IOrderService _orderService;
    // </custom:parameters>
    // <custom:constructor>
    public OrderController(IMapper mapper, IOrderService orderService)
    {
      _mapper = mapper;
      _orderService = orderService;
    }
    // </custom:constructor>
    // @c4-id: ddd39770-2b47-cf07-1488-4bb8dfb531e3 (operation)
    /// <summary>
    /// Reads the advertised coupon shown in the top bar.
    /// </summary>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpGet("getCouponInfo")]
    // <custom:customAttributesGetCouponInfo>
    // </custom:customAttributesGetCouponInfo>
    public async Task<ActionResult<GetCouponInfoResponse>> GetCouponInfo(CancellationToken requestAborted)
    {
      // <custom:GetCouponInfo>
      throw new NotImplementedException();
      // </custom:GetCouponInfo>
    }

    // @c4-id: db27d9d7-660f-1d15-6e77-ee1e4d18235e (operation)
    /// <summary>
    /// Places an order and returns its confirmation; 400 with field errors, refused coupon or refused payment.
    /// </summary>
    /// <param name="request">The request object</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpPost("placeOrder")]
    // <custom:customAttributesPlaceOrder>
    // </custom:customAttributesPlaceOrder>
    public async Task<ActionResult<PlaceOrderResponse>> PlaceOrder(PlaceOrderRequest request, CancellationToken requestAborted)
    {
      // <custom:PlaceOrder>
      throw new NotImplementedException();
      // </custom:PlaceOrder>
    }

    // @c4-id: 558ab4dd-7f6e-d8e0-43e3-7a432ecf865d (operation)
    /// <summary>
    /// Prices a cart without side effects.
    /// </summary>
    /// <param name="request">The request object</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpPost("quoteOrder")]
    // <custom:customAttributesQuoteOrder>
    // </custom:customAttributesQuoteOrder>
    public async Task<ActionResult<QuoteOrderResponse>> QuoteOrder(QuoteOrderRequest request, CancellationToken requestAborted)
    {
      // <custom:QuoteOrder>
      // Requirements: §REQ:ORDR-ORDR-API-23VS4U (anonymous: no authorization), §REQ:ORDR-ORDR-RLS-2P3MWS.
      try
      {
        Quote quote = await _orderService.QuoteOrder(request.Lines ?? new List<OrderLineInput>(), request.CouponCode, requestAborted);
        return Ok(new QuoteOrderResponse { Quote = quote });
      }
      catch (InvalidOrderLineException ex)
      {
        return BadRequest(new { message = ex.Message });
      }
      catch (ServiceUnavailableException ex)
      {
        return StatusCode(StatusCodes.Status503ServiceUnavailable, new { message = ex.Message });
      }
      // </custom:QuoteOrder>
    }

    // <custom:methods>
    // </custom:methods>
  }
}
/* #end-template microservice-root/controller/controller.ejs */
