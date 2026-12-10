/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/controller/controller.ejs */
// @c4-id: fc0b5149-33e9-327d-bd03-2a411d121c99 (controller)
using MapsterMapper;
using EShop.Store.Orders.Dto.Return;
using EShop.Store.Orders.Dto;
using CodeArchitects.Platform.Common.Collections;
using Microsoft.AspNetCore.Mvc;
using System.Threading;
using System.Threading.Tasks;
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
  [Route("api/eshop/store/orders/return")]
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ReturnController : ControllerBase
  {
    private readonly IMapper _mapper;
    // <custom:parameters>
    private readonly IReturnService _returnService;
    // </custom:parameters>
    // <custom:constructor>
    public ReturnController(IMapper mapper, IReturnService returnService)
    {
      _mapper = mapper;
      _returnService = returnService;
    }
    // </custom:constructor>
    // @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
    /// <summary>
    /// Looks up an order for a return. A POST so that number and email travel in the body, never in the URL; changes nothing.
    /// </summary>
    /// <param name="request">The request object</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpPost("findOrderForReturn")]
    // <custom:customAttributesFindOrderForReturn>
    // </custom:customAttributesFindOrderForReturn>
    public async Task<ActionResult<FindOrderForReturnResponse>> FindOrderForReturn(FindOrderForReturnRequest request, CancellationToken requestAborted)
    {
      // <custom:FindOrderForReturn>
      // Requirements: §REQ:ORDR-RTRN-LKP-33MYFQ, §REQ:ORDR-RTRN-LKP-4K6BBP (POST body only, generic error), §REQ:ORDR-RTRN-LKP-2CAK6W (no internals).
      if (string.IsNullOrWhiteSpace(request?.OrderNumber) || string.IsNullOrWhiteSpace(request?.Email))
      {
        return NotFound(new { message = ReturnOrderNotFoundException.CustomerMessage });
      }
      try
      {
        ReturnLookup lookup = await _returnService.FindOrderForReturn(request?.OrderNumber!, request?.Email!, requestAborted);
        return Ok(new FindOrderForReturnResponse { Order = lookup });
      }
      catch (ReturnOrderNotFoundException)
      {
        return NotFound(new { message = ReturnOrderNotFoundException.CustomerMessage });
      }
      catch (Exception) when (!requestAborted.IsCancellationRequested)
      {
        return StatusCode(StatusCodes.Status500InternalServerError, new { message = "Si è verificato un errore. Riprova più tardi." });
      }
      // </custom:FindOrderForReturn>
    }

    // <custom:methods>
    // </custom:methods>
  }
}
/* #end-template microservice-root/controller/controller.ejs */
