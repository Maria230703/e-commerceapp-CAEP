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

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Domain.Repositories
{
  public interface IProductRepository : IRepository<Product, Guid>
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/repositories/repository-interface.ejs */
