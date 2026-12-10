/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/repositories/repository-interface.ejs */
// @c4-id: 3caf420a-0472-e010-3c01-5c610f17e2dd (entity)
// --inject:USING--
using EShop.Store.Orders.Domain.Model;
using CodeArchitects.Platform.Data;
// --inject:USING--
using System;
using System.Threading;
using System.Threading.Tasks;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Domain.Repositories
{
  public interface IOrderRepository : IRepository<Order, Guid>
  {
    // --inject:CLASS_DEFINITION_1--
    /// <summary>
    /// Finds an order by its number, or null when none has it. Read only.
    /// </summary>
    /// <param name="number">Order number, already normalised (trimmed, upper case).</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    Task<Order?> FindByNumberAsync(string number, CancellationToken cancellationToken = default);

    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/repositories/repository-interface.ejs */
