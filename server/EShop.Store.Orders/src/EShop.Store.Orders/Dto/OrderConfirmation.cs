/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/dto/dto.ejs */
// @c4-id: ad49b126-06ee-1155-dad2-01d7e9855473 (dto)
using System;

namespace EShop.Store.Orders.Dto
{
  /// <summary>
  /// What the customer sees after placing an order: number, status, amount and, for bank transfer, the test IBAN and reference.
  /// </summary>
  public partial class OrderConfirmation
  {
    /// <summary>
    /// Order number
    /// </summary>
    public required string Number { get; set; }
    /// <summary>
    /// Confirmed or AwaitingPayment
    /// </summary>
    public required OrderStatus Status { get; set; }
    /// <summary>
    /// Chosen method
    /// </summary>
    public required PaymentMethod PaymentMethod { get; set; }
    /// <summary>
    /// Amount charged or due
    /// </summary>
    public int TotalCents { get; set; }
    /// <summary>
    /// Test IBAN, bank transfer only
    /// </summary>
    public string? BankTransferIban { get; set; }
    /// <summary>
    /// Payment reference with the order number, bank transfer only
    /// </summary>
    public string? BankTransferReference { get; set; }
  }
}

/* #end-template microservice-root/dto/dto.ejs */
