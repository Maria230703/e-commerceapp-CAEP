/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
\**********************************************************/

/* #begin-template unit-test/mappings/mapping-test-mapster.ejs */
// @c4-id: 62e36307-84cd-243f-9e82-5ddc15507f87 (mapping)
using Mapster;
using MapsterMapper;
using Xunit;
using EShop.Store.Catalog.Mappings;

namespace EShop.Store.Catalog.UnitTests.Mappings
{
  public class ProductTests
  {
    [Fact]
    public void ProductProfile_ShouldBeValid()
    {
      // Arrange, Act
      var config = new TypeAdapterConfig();
      config.Scan(typeof(ProductProfile).Assembly);

      // Assert
      config.Compile();
    }
  }
}
/* #end-template unit-test/mappings/mapping-test-mapster.ejs */
