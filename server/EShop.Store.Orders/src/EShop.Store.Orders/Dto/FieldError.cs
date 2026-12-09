/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: d0859e38-ec3c-66e3-7e52-092281c61ed8 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// A validation message tied to one input field.
  /// </summary>
  public partial class FieldError
  {
    /// <summary>
    /// Field name
    /// </summary>
    public required string Field { get; set; }
    /// <summary>
    /// Italian message
    /// </summary>
    public required string Message { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
