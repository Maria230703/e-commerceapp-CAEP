/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/repositories/entity-repository.ejs */
// @c4-id: e7e971bf-45de-0236-7546-5e81913bc9c9 (entity)
// --inject:USING--
using EShop.Store.Orders.Domain.Model;
using EShop.Store.Orders.Domain.Repositories;
using EShop.Store.Orders.Infrastructure.Data;
using CodeArchitects.Platform.Data.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Infrastructure.Repositories
{
  public class OrderItemRepository : EFCoreRepository<OrderItem, Guid>, IOrderItemRepository
  {
    // --inject:CLASS_DEFINITION_1--
    public OrderItemRepository(IDataContext context) : base(context)
    { }

    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/infrastructure/repositories/entity-repository.ejs */
