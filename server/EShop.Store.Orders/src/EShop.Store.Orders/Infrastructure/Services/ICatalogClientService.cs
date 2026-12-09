/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
// @c4-id: 68de33ed-af4b-3054-3c96-8f9145a94d7c (infrastructural-service)
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
// --inject:using--
using EShop.Store.Orders.Dto;
// --inject:using--
namespace EShop.Store.Orders.Infrastructure.Services
{
  // --inject:RESPONSES--
  // --inject:RESPONSES--
  // --inject:SERVICE_NAME--
  public interface ICatalogClientService
  // --inject:SERVICE_NAME--
  {
    // --inject:METHODS--
    // @c4-id: 6adfbf1f-a3be-61ee-5227-89d001078ca5 (method)
    /// <summary>
    /// Reads the product by slug from Catalog over HTTP and returns the line with the authoritative name and unit price; unknown slug is refused.
    /// </summary>
    /// <param name="productSlug">Catalog product slug</param>
    /// <param name="quantity">Pieces</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<OrderItem> PriceLine(string productSlug, int quantity, CancellationToken cancellationToken);

    // --inject:METHODS--
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
