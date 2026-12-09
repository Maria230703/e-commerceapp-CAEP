using System;

namespace EShop.Store.Orders.Domain.Exceptions
{
  /// <summary>
  /// A collaborating service does not answer. Answered as 503 service unavailable.
  /// </summary>
  public class ServiceUnavailableException : Exception
  {
    /// <summary>
    /// Creates the exception for the unreachable service.
    /// </summary>
    /// <param name="serviceName">Name of the service that did not answer.</param>
    /// <param name="innerException">The transport failure, when any.</param>
    public ServiceUnavailableException(string serviceName, Exception? innerException = null)
      : base($"Servizio {serviceName} non disponibile", innerException)
    {
    }
  }
}
