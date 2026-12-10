/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template unit-test/controller/custom-tests.ejs */
// @c4-id: fc0b5149-33e9-327d-bd03-2a411d121c99 (controller)
using System.Diagnostics.CodeAnalysis;
using System.Threading.Tasks;
using Xunit;
// <custom:using>
using System;
using Moq;
// </custom:using>
namespace EShop.Store.Orders.UnitTests.Controllers
{
  /// <summary>
  /// ReturnControllerTests implementation
  /// </summary>
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ReturnControllerTests : ReturnControllerBaseTests
  {
    // <custom:parameters>
    // </custom:parameters>
    /// <summary>
    /// ReturnControllerTests constructor
    /// </summary>
    public ReturnControllerTests(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    ) : base()
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
    /// <inheritdoc />
    public override async Task FindOrderForReturn_Test()
    {
      // <custom:FindOrderForReturn_Test>
      // §REQ:ORDR-RTRN-LKP-33MYFQ The operation answers the lookup of the service.
      var service = new Moq.Mock<EShop.Store.Orders.Application.Abstractions.Services.IReturnService>();
      service.Setup(s => s.FindOrderForReturn("ORD-1", "a@b.it", System.Threading.CancellationToken.None))
        .ReturnsAsync(new EShop.Store.Orders.Dto.ReturnLookup { Number = "ORD-1", Status = EShop.Store.Orders.Dto.OrderStatus.Confirmed, Eligible = true });
      var controller = new EShop.Store.Orders.Controllers.ReturnController(new Moq.Mock<MapsterMapper.IMapper>().Object, service.Object);

      var result = await controller.FindOrderForReturn(
        new EShop.Store.Orders.Dto.Return.FindOrderForReturnRequest { OrderNumber = "ORD-1", Email = "a@b.it" }, System.Threading.CancellationToken.None);

      Assert.IsType<Microsoft.AspNetCore.Mvc.OkObjectResult>(result.Result);
      // </custom:FindOrderForReturn_Test>
    }

    // <custom:methods>
    // </custom:methods>
  }

  #region base ReturnControllerTests test class implementation
  /// <summary>
  /// controller Return tests
  /// </summary>
  /// <remarks>complete all automatically generated tests</remarks>
  [ExcludeFromCodeCoverage]
  public abstract class ReturnControllerBaseTests
  {
    // @c4-id: 247f0441-c7e2-44b8-34fd-ee4280ca85aa (operation)
    /// <summary>
    /// controller API method FindOrderForReturn unit test prototype
    /// </summary>
    [Fact(DisplayName = "controller:OrdersReturn::findOrderForReturn")]
    public abstract Task FindOrderForReturn_Test();

    // <custom:baseMethods>
    // </custom:baseMethods>
  }
  #endregion base ReturnControllerTests test class implementation
}
/* #end-template unit-test/controller/custom-tests.ejs */
