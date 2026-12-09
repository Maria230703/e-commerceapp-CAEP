/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
// @c4-id: 9e46642f-38bf-26f7-3303-749ad6e07398 (domain-service)
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EShop.Store.Catalog.Application.Abstractions.Services;
using CodeArchitects.Platform.Data.Tracking;
using EShop.Store.Catalog.Dto;
using System.Threading;
using CodeArchitects.Platform.Data;
using EShop.Store.Catalog.Domain.Repositories;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Catalog.Application.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ProductService : IProductService
  {
    // <custom:parameters>
    // </custom:parameters>
    public ProductService(
    // <custom:constructorParameters>
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      // </custom:constructorBody>
    }

    // @c4-id: 2165c0c1-b466-dc89-098e-3d735bd17f11 (method)
    /// <inheritdoc />
    public async Task<Product> GetProductById(Guid id, CancellationToken cancellationToken)
    {
      // <custom:GetProductById>
      throw new NotImplementedException();
      // </custom:GetProductById>
    }

    // @c4-id: da17fbb5-107e-0af4-a8be-5579c0ad0c5a (method)
    /// <inheritdoc />
    public async Task<Product> GetProductBySlug(string slug, CancellationToken cancellationToken)
    {
      // <custom:GetProductBySlug>
      throw new NotImplementedException();
      // </custom:GetProductBySlug>
    }

    // @c4-id: f87026de-9443-4430-5b44-038cfda27de4 (method)
    /// <inheritdoc />
    public async Task<IEnumerable<Product>> GetProducts(ProductCategory? category, string? search, CancellationToken cancellationToken)
    {
      // <custom:GetProducts>
      throw new NotImplementedException();
      // </custom:GetProducts>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
