/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/repositories/repository-interface.ejs */
// @c4-id: e7e971bf-45de-0236-7546-5e81913bc9c9 (entity)
// --inject:USING--
using EShop.Store.Orders.Domain.Model;
using CodeArchitects.Platform.Data;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Domain.Repositories
{
  public interface IOrderItemRepository : IRepository<OrderItem, Guid>
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/repositories/repository-interface.ejs */
