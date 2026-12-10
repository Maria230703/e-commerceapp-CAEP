using System;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using EShop.Store.Orders.Application.Abstractions.Services;
using EShop.Store.Orders.Controllers;
using EShop.Store.Orders.Domain.Exceptions;
using EShop.Store.Orders.Dto;
using EShop.Store.Orders.Dto.Return;
using FluentAssertions;
using MapsterMapper;
using Microsoft.AspNetCore.Mvc;
using Moq;
using Xunit;

namespace EShop.Store.Orders.UnitTests.Controllers
{
  /// <summary>
  /// Unit tests of the return lookup operation of the controller.
  /// </summary>
  public class ReturnLookupControllerTests
  {
    private static ReturnController Controller(Mock<IReturnService> service) => new ReturnController(new Mock<IMapper>().Object, service.Object);

    // §REQ:ORDR-RTRN-LKP-33MYFQ
    [Fact(DisplayName = "controller:ReturnController::findOrderForReturn answers the lookup")]
    public async Task FindOrderForReturn_AnswersTheLookup()
    {
      var service = new Mock<IReturnService>();
      service.Setup(s => s.FindOrderForReturn("ORD-1", "a@b.it", It.IsAny<CancellationToken>()))
        .ReturnsAsync(new ReturnLookup { Number = "ORD-1", Status = OrderStatus.Confirmed, Eligible = true });

      var result = await Controller(service).FindOrderForReturn(new FindOrderForReturnRequest { OrderNumber = "ORD-1", Email = "a@b.it" }, CancellationToken.None);

      var ok = result.Result.Should().BeOfType<OkObjectResult>().Subject;
      ((FindOrderForReturnResponse)ok.Value!).Order.Number.Should().Be("ORD-1");
    }

    // §REQ:ORDR-RTRN-LKP-4K6BBP
    [Fact(DisplayName = "controller:ReturnController::findOrderForReturn a wrong pair is one generic not-found error without echoing the data")]
    public async Task FindOrderForReturn_WrongPair_IsGenericNotFound()
    {
      var service = new Mock<IReturnService>();
      service.Setup(s => s.FindOrderForReturn(It.IsAny<string>(), It.IsAny<string>(), It.IsAny<CancellationToken>())).ThrowsAsync(new ReturnOrderNotFoundException());

      var result = await Controller(service).FindOrderForReturn(new FindOrderForReturnRequest { OrderNumber = "ORD-SEGRETO", Email = "segreto@mail.it" }, CancellationToken.None);

      var notFound = result.Result.Should().BeOfType<NotFoundObjectResult>().Subject;
      notFound.Value!.ToString().Should().Contain("Non troviamo un ordine con questi dati.");
      notFound.Value!.ToString().Should().NotContain("SEGRETO").And.NotContain("segreto@mail.it");
    }

    // §REQ:ORDR-RTRN-LKP-4K6BBP
    [Fact(DisplayName = "controller:ReturnController::findOrderForReturn a missing field is the same generic error")]
    public async Task FindOrderForReturn_MissingField_IsGenericNotFound()
    {
      var service = new Mock<IReturnService>();

      var result = await Controller(service).FindOrderForReturn(new FindOrderForReturnRequest { OrderNumber = "ORD-1", Email = null! }, CancellationToken.None);

      result.Result.Should().BeOfType<NotFoundObjectResult>();
      service.VerifyNoOtherCalls();
    }

    // §REQ:ORDR-RTRN-LKP-4K6BBP
    [Fact(DisplayName = "controller:ReturnController::findOrderForReturn accepts only POST")]
    public void FindOrderForReturn_IsPostOnly()
    {
      MethodInfo method = typeof(ReturnController).GetMethod(nameof(ReturnController.FindOrderForReturn))!;

      method.GetCustomAttributes<HttpPostAttribute>().Should().HaveCount(1);
      method.GetCustomAttributes<HttpGetAttribute>().Should().BeEmpty();
    }

    // §REQ:ORDR-RTRN-LKP-2CAK6W
    [Fact(DisplayName = "controller:ReturnController::findOrderForReturn an unexpected failure answers a short generic server error")]
    public async Task FindOrderForReturn_UnexpectedFailure_IsGenericServerError()
    {
      var service = new Mock<IReturnService>();
      service.Setup(s => s.FindOrderForReturn(It.IsAny<string>(), It.IsAny<string>(), It.IsAny<CancellationToken>()))
        .ThrowsAsync(new InvalidOperationException("Cannot open C:\\secret\\orders.db"));

      var result = await Controller(service).FindOrderForReturn(new FindOrderForReturnRequest { OrderNumber = "ORD-1", Email = "a@b.it" }, CancellationToken.None);

      var error = result.Result.Should().BeOfType<ObjectResult>().Subject;
      error.StatusCode.Should().Be(500);
      error.Value!.ToString().Should().NotContain("secret").And.NotContain("orders.db");
    }
  }
}
