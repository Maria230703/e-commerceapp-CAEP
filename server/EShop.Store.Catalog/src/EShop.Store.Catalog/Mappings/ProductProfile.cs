/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/mappings/mapping.ejs */
// @c4-id: 62e36307-84cd-243f-9e82-5ddc15507f87 (mapping)
using Mapster;
using MapsterMapper;
using CodeArchitects.Platform.Common.Collections;
using EShop.Store.Catalog.Dto;
using EShop.Store.Catalog.Domain.Model;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Catalog.Mappings
{
  public class ProductProfile : IRegister
  {
    // <custom:parameters>
    // </custom:parameters>
    private TypeAdapterConfig _config = null!;

    // <custom:register>
    public void Register(TypeAdapterConfig config)
    {
      _config = config;
      // </custom:register>
      MapProductEntityToProductDto();
      MapProductDtoToProductEntity();
      // <custom:mappings>
      // </custom:mappings>
    }

    public void MapProductEntityToProductDto()
    {
      _config.NewConfig<EShop.Store.Catalog.Domain.Model.Product, Dto.Product>()
      // <custom:mapFromProductToProduct>
      // </custom:mapFromProductToProduct>
      ;
    }

    public void MapProductDtoToProductEntity()
    {
      _config.NewConfig<Dto.Product, EShop.Store.Catalog.Domain.Model.Product>()
      // <custom:mapFromProductToProduct>
      // </custom:mapFromProductToProduct>
      ;
    }

    // <custom:methods>
    // </custom:methods>
  }
}
/* #end-template microservice-root/mappings/mapping.ejs */
