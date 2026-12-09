/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/repositories/entity-repository.ejs */
// @c4-id: 02ac9664-84ab-622d-cf2c-af76c5512e0c (entity)
// --inject:USING--
using EShop.Store.Catalog.Domain.Model;
using EShop.Store.Catalog.Domain.Repositories;
using EShop.Store.Catalog.Infrastructure.Data;
using CodeArchitects.Platform.Data.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
// --inject:USING--
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Infrastructure.Repositories
{
  public class ProductRepository : EFCoreRepository<Product, Guid>, IProductRepository
  {
    // --inject:CLASS_DEFINITION_1--
    public ProductRepository(IDataContext context) : base(context)
    { }

    /// <inheritdoc />
    public async Task<IReadOnlyList<Product>> GetAllOrderedAsync(CancellationToken cancellationToken = default)
      => await Entities.AsNoTracking().OrderBy(p => p.SortOrder).ToListAsync(cancellationToken);

    /// <inheritdoc />
    public async Task<Product?> FindBySlugAsync(string slug, CancellationToken cancellationToken = default)
      => await Entities.AsNoTracking().FirstOrDefaultAsync(p => p.Slug == slug, cancellationToken);

    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/infrastructure/repositories/entity-repository.ejs */
