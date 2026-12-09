/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/services/service-class.ejs */
// @c4-id: ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9 (controller)
using EShop.Store.Orders.Dto.Catalog.ProductEnvelopes;
using EShop.Store.Orders.Dto.Catalog;
using EShop.Store.Orders.Domain.Services.Catalog.Product;
using System.Net.Http.Json;
using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.WebUtilities;
using System.Collections.Generic;

namespace EShop.Store.Orders.Infrastructure.Services.Catalog.Product
{
  public class ProductService : IProductService
  {
    private readonly HttpClient _httpClient;

    public ProductService(HttpClient httpClient)
    {
      _httpClient = httpClient;
    }

    /// <summary>
    /// Reads a Product by its id.
    /// </summary>
    /// <param name="id">The id of the Product.</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    public async Task<GetProductByIdResponse> GetProductByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
      string url = QueryHelpers.AddQueryString("api/eshop/store/catalog/product/getProductById", new Dictionary<string, string?>()
      {

        [nameof(id)] = Stringify(id),

      });
      return await _httpClient.GetFromJsonAsync<GetProductByIdResponse>(url, cancellationToken) ??
      throw new InvalidOperationException("Empty response from service");
    }

    /// <summary>
    /// Reads a Product by its stable slug.
    /// </summary>
    /// <param name="slug">The slug of the Product.</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    public async Task<GetProductBySlugResponse> GetProductBySlugAsync(string slug, CancellationToken cancellationToken = default)
    {
      string url = QueryHelpers.AddQueryString("api/eshop/store/catalog/product/getProductBySlug", new Dictionary<string, string?>()
      {

        [nameof(slug)] = Stringify(slug),

      });
      return await _httpClient.GetFromJsonAsync<GetProductBySlugResponse>(url, cancellationToken) ??
      throw new InvalidOperationException("Empty response from service");
    }

    /// <summary>
    /// Reads the Products.
    /// </summary>
    /// <param name="category">Only products of this category; all when omitted</param>
    /// <param name="search">Text matched against name and description, case-insensitive</param>
    /// <param name="cancellationToken">Cancellation Token request</param>
    public async Task<GetProductsResponse> GetProductsAsync(ProductCategory? category, string? search, CancellationToken cancellationToken = default)
    {
      string url = QueryHelpers.AddQueryString("api/eshop/store/catalog/product/getProducts", new Dictionary<string, string?>()
      {

        [nameof(category)] = Stringify(category),

        [nameof(search)] = Stringify(search),

      });
      return await _httpClient.GetFromJsonAsync<GetProductsResponse>(url, cancellationToken) ??
      throw new InvalidOperationException("Empty response from service");
    }

    private static string? Stringify(object? obj) => obj?.ToString();
  }
}

/* #end-template microservice-root/infrastructure/services/service-class.ejs */
