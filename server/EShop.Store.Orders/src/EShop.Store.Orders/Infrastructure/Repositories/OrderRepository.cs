/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/repositories/entity-repository.ejs */
// @c4-id: 3caf420a-0472-e010-3c01-5c610f17e2dd (entity)
// --inject:USING--
using EShop.Store.Orders.Domain.Model;
using EShop.Store.Orders.Domain.Repositories;
using EShop.Store.Orders.Infrastructure.Data;
using CodeArchitects.Platform.Data.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
// --inject:USING--
using System;
using System.Threading;
using System.Threading.Tasks;
using System.Linq;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Infrastructure.Repositories
{
  public class OrderRepository : EFCoreRepository<Order, Guid>, IOrderRepository
  {
    // --inject:CLASS_DEFINITION_1--
    public OrderRepository(IDataContext context) : base(context)
    { }

    /// <inheritdoc />
    public async Task<Order?> FindByNumberAsync(string number, CancellationToken cancellationToken = default)
      => await Entities.AsNoTracking().FirstOrDefaultAsync(o => o.Number == number, cancellationToken);

    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/infrastructure/repositories/entity-repository.ejs */
