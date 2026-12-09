/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/tenant-base-entity.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
// --inject:USING--
using System;

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Domain.Model
{
  /// <summary>
  /// Tenant Entity
  /// </summary>
  public partial class TenantBaseEntity : EntityBase
  {
    // --inject:CLASS_DEFINITION_1--
    // --inject:FIELDS--
    /// <summary>
    /// TenantId
    /// </summary>
    public Guid TenantId { get; set; }

    // --inject:FIELDS--
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/domain/model/tenant-base-entity.ejs */
