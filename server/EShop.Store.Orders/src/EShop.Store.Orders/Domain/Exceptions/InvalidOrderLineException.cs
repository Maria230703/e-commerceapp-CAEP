using System;

namespace EShop.Store.Orders.Domain.Exceptions
{
  /// <summary>
  /// A cart line the service refuses: unknown product or quantity out of range. Answered as a client error.
  /// </summary>
  public class InvalidOrderLineException : Exception
  {
    /// <summary>
    /// Creates the exception with the message shown to the customer.
    /// </summary>
    /// <param name="message">Customer-facing message.</param>
    public InvalidOrderLineException(string message) : base(message)
    {
    }
  }
}
