/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: 68de33ed-af4b-3054-3c96-8f9145a94d7c (infrastructural-service)
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CodeArchitects.Platform.Data.Tracking;
using EShop.Store.Orders.Dto;
using System.Threading;
using CodeArchitects.Platform.Data;
using EShop.Store.Orders.Domain.Repositories;
// <custom:using>
using System;
using System.Net;
using System.Net.Http;
using EShop.Store.Orders.Domain.Exceptions;
using CatalogProductService = EShop.Store.Orders.Domain.Services.Catalog.Product.IProductService;
// </custom:using>
namespace EShop.Store.Orders.Infrastructure.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class CatalogClientService : ICatalogClientService
  {
    // <custom:parameters>
    private readonly CatalogProductService _catalog;
    // </custom:parameters>
    public CatalogClientService(
    // <custom:constructorParameters>
    CatalogProductService catalog
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      _catalog = catalog;
      // </custom:constructorBody>
    }

    // @c4-id: 6adfbf1f-a3be-61ee-5227-89d001078ca5 (method)
    /// <inheritdoc />
    public async Task<OrderItem> PriceLine(string productSlug, int quantity, CancellationToken cancellationToken)
    {
      // <custom:PriceLine>
      // Requirements: §REQ:ORDR-CTLG-CLNT-93A8J3, §REQ:ORDR-CTLG-CLNT-79TMEX, §REQ:ORDR-CTLG-CLNT-7GKPK2.
      try
      {
        var response = await _catalog.GetProductBySlugAsync(productSlug, cancellationToken);
        return new OrderItem
        {
          ProductSlug = response.Product.Slug,
          ProductName = response.Product.Name,
          UnitPriceCents = response.Product.PriceCents,
          Quantity = quantity
        };
      }
      catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
      {
        throw new InvalidOrderLineException("Articolo non valido");
      }
      catch (HttpRequestException ex)
      {
        throw new ServiceUnavailableException("Catalog", ex);
      }
      catch (TaskCanceledException ex) when (!cancellationToken.IsCancellationRequested)
      {
        throw new ServiceUnavailableException("Catalog", ex);
      }
      // </custom:PriceLine>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
