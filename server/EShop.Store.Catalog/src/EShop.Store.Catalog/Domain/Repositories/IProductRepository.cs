/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/repositories/repository-interface.ejs */
// @c4-id: 02ac9664-84ab-622d-cf2c-af76c5512e0c (entity)
// --inject:USING--
using EShop.Store.Catalog.Domain.Model;
using CodeArchitects.Platform.Data;
// --inject:USING--
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Domain.Repositories
{
  public interface IProductRepository : IRepository<Product, Guid>
  {
    // --inject:CLASS_DEFINITION_1--
    /// <summary>
    /// Reads every product in featured order (ascending <c>SortOrder</c>).
    /// </summary>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The products, featured first.</returns>
    Task<IReadOnlyList<Product>> GetAllOrderedAsync(CancellationToken cancellationToken = default);

    /// <summary>
    /// Finds a product by its stable slug.
    /// </summary>
    /// <param name="slug">The slug of the product.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The product, or null when the slug is unknown.</returns>
    Task<Product?> FindBySlugAsync(string slug, CancellationToken cancellationToken = default);

    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/repositories/repository-interface.ejs */
