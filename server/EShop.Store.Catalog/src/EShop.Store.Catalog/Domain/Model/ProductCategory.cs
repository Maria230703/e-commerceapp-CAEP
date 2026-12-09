/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/domain/model/enum.ejs */
// @c4-id: 338f2c1c-5b8e-d344-ef97-51eae72aa48a (entity)
// --inject:USING--
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
// --inject:USING--
using System;

namespace EShop.Store.Catalog.Domain.Model
{
  /// <summary>
  /// The values of ProductCategory.
  /// </summary>
  public enum ProductCategory
  {
    // --inject:ENUMERATOR_VALUES--
    /// <summary>
    /// Arredo
    /// </summary>
    Arredo,
    /// <summary>
    /// Oggettistica
    /// </summary>
    Oggettistica,
    /// <summary>
    /// Cornici
    /// </summary>
    Cornici
    // --inject:ENUMERATOR_VALUES--
  }
}

/* #end-template microservice-root/domain/model/enum.ejs */
