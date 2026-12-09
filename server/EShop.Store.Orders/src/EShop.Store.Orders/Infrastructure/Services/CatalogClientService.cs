/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: 68de33ed-af4b-3054-3c96-8f9145a94d7c (infrastructural-service)
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CodeArchitects.Platform.Data.Tracking;
using EShop.Store.Orders.Dto;
using System.Threading;
using CodeArchitects.Platform.Data;
using EShop.Store.Orders.Domain.Repositories;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Orders.Infrastructure.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class CatalogClientService : ICatalogClientService
  {
    // <custom:parameters>
    // </custom:parameters>
    public CatalogClientService(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: 6adfbf1f-a3be-61ee-5227-89d001078ca5 (method)
    /// <inheritdoc />
    public async Task<OrderItem> PriceLine(string productSlug, int quantity, CancellationToken cancellationToken)
    {
      // <custom:PriceLine>
      throw new NotImplementedException();
      // </custom:PriceLine>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
