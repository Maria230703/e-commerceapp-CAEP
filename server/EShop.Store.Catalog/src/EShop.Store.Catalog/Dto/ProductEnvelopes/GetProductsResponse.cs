/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/response-base.ejs */
// @c4-id: ac736cfa-a87e-9b68-56ce-a4dead3bc4e9 (operation)
using System;
using System.Collections.Generic;

namespace EShop.Store.Catalog.Dto.ProductEnvelopes
{
  public class GetProductsResponse
  {
    /// <summary>
    /// The Product.
    /// </summary>
    public required IEnumerable<Product> Products { get; set; }
  }
}

/* #end-template microservice-root/dto/response-base.ejs */
