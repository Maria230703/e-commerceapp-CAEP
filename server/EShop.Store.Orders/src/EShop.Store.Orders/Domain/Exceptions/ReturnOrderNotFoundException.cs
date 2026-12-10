using System;

namespace EShop.Store.Orders.Domain.Exceptions
{
  /// <summary>
  /// No order matches the number and the email of a return lookup. One generic error for a wrong number, a wrong email
  /// or a missing field, so the lookup never tells which of the two was wrong. Answered as a client error.
  /// </summary>
  public class ReturnOrderNotFoundException : Exception
  {
    /// <summary>
    /// Customer-facing message of the lookup miss.
    /// </summary>
    public const string CustomerMessage = "Non troviamo un ordine con questi dati.";

    /// <summary>
    /// Creates the exception with the generic message.
    /// </summary>
    public ReturnOrderNotFoundException() : base(CustomerMessage)
    {
    }
  }
}
