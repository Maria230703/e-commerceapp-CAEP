/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/

/* #begin-template unit-test/mappings/mapping-test-mapster.ejs */
// @c4-id: f0118b27-76d8-e840-8c1c-77a2ea9759e5 (mapping)
using Mapster;
using MapsterMapper;
using Xunit;
using EShop.Store.Orders.Mappings;

namespace EShop.Store.Orders.UnitTests.Mappings
{
  public class OrderItemTests
  {
    [Fact]
    public void OrderItemProfile_ShouldBeValid()
    {
      // Arrange, Act
      var config = new TypeAdapterConfig();
      config.Scan(typeof(OrderItemProfile).Assembly);

      // Assert
      config.Compile();
    }
  }
}
/* #end-template unit-test/mappings/mapping-test-mapster.ejs */
