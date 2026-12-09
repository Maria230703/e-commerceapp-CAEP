/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/controller/controller.ejs */
// @c4-id: ce081eeb-a5cf-0872-1a9a-1a58f4ada5c9 (controller)
using MapsterMapper;
using EShop.Store.Catalog.Dto.ProductEnvelopes;
using EShop.Store.Catalog.Dto;
using CodeArchitects.Platform.Common.Collections;
using Microsoft.AspNetCore.Mvc;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Catalog.Controllers
{
  [ApiController]
  [Route("api/eshop/store/catalog/product")]
  // <custom:classAttributes>
  // </custom:classAttributes>
  public class ProductController : ControllerBase
  {
    private readonly IMapper _mapper;
    // <custom:parameters>
    // </custom:parameters>
    // <custom:constructor>
    public ProductController(IMapper mapper)
    {
      _mapper = mapper;
    }
    // </custom:constructor>
    // @c4-id: ead34bbe-efac-3ca2-c08e-20925da8de22 (operation)
    /// <summary>
    /// Reads a Product by its id.
    /// </summary>
    /// <param name="id">The id of the Product.</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpGet("getProductById")]
    // <custom:customAttributesGetProductById>
    // </custom:customAttributesGetProductById>
    public async Task<ActionResult<GetProductByIdResponse>> GetProductById(Guid id, CancellationToken requestAborted)
    {
      // <custom:GetProductById>
      throw new NotImplementedException();
      // </custom:GetProductById>
    }

    // @c4-id: 5f05d420-c149-3124-1f1a-27c2db93b932 (operation)
    /// <summary>
    /// Reads a Product by its stable slug.
    /// </summary>
    /// <param name="slug">The slug of the Product.</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpGet("getProductBySlug")]
    // <custom:customAttributesGetProductBySlug>
    // </custom:customAttributesGetProductBySlug>
    public async Task<ActionResult<GetProductBySlugResponse>> GetProductBySlug(string slug, CancellationToken requestAborted)
    {
      // <custom:GetProductBySlug>
      throw new NotImplementedException();
      // </custom:GetProductBySlug>
    }

    // @c4-id: ac736cfa-a87e-9b68-56ce-a4dead3bc4e9 (operation)
    /// <summary>
    /// Reads the Products.
    /// </summary>
    /// <param name="category">Only products of this category; all when omitted</param>
    /// <param name="search">Text matched against name and description, case-insensitive</param>
    /// <param name="requestAborted">Cancellation Token request</param>
    [HttpGet("getProducts")]
    // <custom:customAttributesGetProducts>
    // </custom:customAttributesGetProducts>
    public async Task<ActionResult<GetProductsResponse>> GetProducts(ProductCategory? category, string? search, CancellationToken requestAborted)
    {
      // <custom:GetProducts>
      throw new NotImplementedException();
      // </custom:GetProducts>
    }

    // <custom:methods>
    // </custom:methods>
  }
}
/* #end-template microservice-root/controller/controller.ejs */
