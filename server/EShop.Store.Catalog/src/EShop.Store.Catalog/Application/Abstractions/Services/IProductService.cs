/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
// @c4-id: 9e46642f-38bf-26f7-3303-749ad6e07398 (domain-service)
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
// --inject:using--
using EShop.Store.Catalog.Dto;
// --inject:using--
namespace EShop.Store.Catalog.Application.Abstractions.Services
{
  // --inject:RESPONSES--
  // --inject:RESPONSES--
  // --inject:SERVICE_NAME--
  public interface IProductService
  // --inject:SERVICE_NAME--
  {
    // --inject:METHODS--
    // @c4-id: 2165c0c1-b466-dc89-098e-3d735bd17f11 (method)
    /// <summary>
    /// Reads a Product by its id.
    /// </summary>
    /// <param name="id">The id of the Product.</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<Product> GetProductById(Guid id, CancellationToken cancellationToken);

    // @c4-id: da17fbb5-107e-0af4-a8be-5579c0ad0c5a (method)
    /// <summary>
    /// Reads a Product by its stable slug.
    /// </summary>
    /// <param name="slug">The slug of the Product.</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<Product> GetProductBySlug(string slug, CancellationToken cancellationToken);

    // @c4-id: f87026de-9443-4430-5b44-038cfda27de4 (method)
    /// <summary>
    /// Reads the Products.
    /// </summary>
    /// <param name="category">Only products of this category; all when omitted</param>
    /// <param name="search">Text matched against name and description, case-insensitive</param>
    /// <param name="cancellationToken">Cancellation token</param>
    Task<IEnumerable<Product>> GetProducts(ProductCategory? category, string? search, CancellationToken cancellationToken);

    // --inject:METHODS--
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-interface.ejs */
