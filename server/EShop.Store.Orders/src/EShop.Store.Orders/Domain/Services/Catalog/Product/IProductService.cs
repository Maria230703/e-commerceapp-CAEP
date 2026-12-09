/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-interface.ejs */
// @c4-id: ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9 (controller)
using EShop.Store.Orders.Dto.Catalog.ProductEnvelopes;
using EShop.Store.Orders.Dto.Catalog;
using System;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace EShop.Store.Orders.Domain.Services.Catalog.Product
{
  public interface IProductService
  {
    /// <summary>
    /// Reads a Product by its id.
    /// </summary>
    /// <param name="id">The id of the Product.</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    Task<GetProductByIdResponse> GetProductByIdAsync(Guid id, CancellationToken cancellationToken = default);

    /// <summary>
    /// Reads a Product by its stable slug.
    /// </summary>
    /// <param name="slug">The slug of the Product.</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    Task<GetProductBySlugResponse> GetProductBySlugAsync(string slug, CancellationToken cancellationToken = default);

    /// <summary>
    /// Reads the Products.
    /// </summary>
    /// <param name="category">Only products of this category; all when omitted</param>
    /// <param name="search">Text matched against name and description, case-insensitive</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    Task<GetProductsResponse> GetProductsAsync(ProductCategory? category, string? search, CancellationToken cancellationToken = default);

  }
}

/* #end-template microservice-root/domain/services/service-interface.ejs */
