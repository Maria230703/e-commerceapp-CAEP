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
using MapsterMapper;
using DomainProduct = EShop.Store.Catalog.Domain.Model.Product;
// </custom:using>
namespace EShop.Store.Catalog.Application.Services
{
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ProductService : IProductService
  {
    // <custom:parameters>
    private readonly IProductRepository _products;
    private readonly IMapper _mapper;
    // </custom:parameters>
    public ProductService(
    // <custom:constructorParameters>
    IProductRepository products,
    IMapper mapper
    // </custom:constructorParameters>
    )
    {
      // <custom:constructorBody>
      _products = products;
      _mapper = mapper;
      // </custom:constructorBody>
    }

    // @c4-id: 2165c0c1-b466-dc89-098e-3d735bd17f11 (method)
    /// <inheritdoc />
    public async Task<Product> GetProductById(Guid id, CancellationToken cancellationToken)
    {
      // <custom:GetProductById>
      // Requirements: §REQ:CTLG-SRVC-7TNSEP.
      DomainProduct entity = await _products.FindAsync(id, cancellationToken)
        ?? throw new KeyNotFoundException($"Product {id} not found");
      return _mapper.Map<Product>(entity);
      // </custom:GetProductById>
    }

    // @c4-id: da17fbb5-107e-0af4-a8be-5579c0ad0c5a (method)
    /// <inheritdoc />
    public async Task<Product> GetProductBySlug(string slug, CancellationToken cancellationToken)
    {
      // <custom:GetProductBySlug>
      // Requirements: §REQ:CTLG-SRVC-5HUGDG, §REQ:CTLG-SRVC-6MKQSC, §REQ:CTLG-SRVC-7TNSEP.
      DomainProduct entity = await _products.FindBySlugAsync(slug, cancellationToken)
        ?? throw new KeyNotFoundException($"Product '{slug}' not found");
      return _mapper.Map<Product>(entity);
      // </custom:GetProductBySlug>
    }

    // @c4-id: f87026de-9443-4430-5b44-038cfda27de4 (method)
    /// <inheritdoc />
    public async Task<IEnumerable<Product>> GetProducts(ProductCategory? category, string? search, CancellationToken cancellationToken)
    {
      // <custom:GetProducts>
      // Requirements: §REQ:CTLG-SRVC-43SHQF, §REQ:CTLG-SRVC-8B5GES, §REQ:CTLG-SRVC-6U5BVS.
      IEnumerable<DomainProduct> products = await _products.GetAllOrderedAsync(cancellationToken);
      if (category.HasValue)
      {
        string wanted = category.Value.ToString();
        products = products.Where(p => p.Category.ToString() == wanted);
      }

      string? term = search?.Trim();
      if (!string.IsNullOrEmpty(term))
      {
        products = products.Where(p =>
          p.Name.Contains(term, StringComparison.OrdinalIgnoreCase) ||
          p.Description.Contains(term, StringComparison.OrdinalIgnoreCase));
      }

      return products.Select(p => _mapper.Map<Product>(p)).ToList();
      // </custom:GetProducts>
    }

    // <custom:methods>
    // </custom:methods>
  }
}

/* #end-template microservice-root/domain/services/service-dependencies/dependency-service.ejs */
