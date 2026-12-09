/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: 5e8b2d20-c45c-6ea0-d549-777642f05c21 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// Shipping and contact data entered at checkout.
  /// </summary>
  public partial class ShippingAddress
  {
    /// <summary>
    /// First name
    /// </summary>
    public required string Name { get; set; }
    /// <summary>
    /// Surname
    /// </summary>
    public required string Surname { get; set; }
    /// <summary>
    /// Street address
    /// </summary>
    public required string Address { get; set; }
    /// <summary>
    /// Italian postal code, 5 digits
    /// </summary>
    public required string PostalCode { get; set; }
    /// <summary>
    /// City
    /// </summary>
    public required string City { get; set; }
    /// <summary>
    /// European international prefix, e.g. +39
    /// </summary>
    public required string PhonePrefix { get; set; }
    /// <summary>
    /// Phone number, 6 to 15 digits
    /// </summary>
    public required string Phone { get; set; }
    /// <summary>
    /// Email address
    /// </summary>
    public required string Email { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
