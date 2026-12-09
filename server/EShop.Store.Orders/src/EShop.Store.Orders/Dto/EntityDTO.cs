/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/dto/entity-dto.ejs */
// @c4-id: 5bda9bff-28ed-a89d-8759-2d99f6f45fef (service)
// --inject:USING--
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Dto
{
  public class EntityDTO
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:FIELDS--
    /// <summary>
    /// Entity identifier
    /// </summary>
    public Guid Id { get; set; } = Guid.NewGuid();
    // --inject:FIELDS--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/dto/entity-dto.ejs */
