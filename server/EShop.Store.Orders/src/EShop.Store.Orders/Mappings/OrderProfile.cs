/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/

/* #begin-template microservice-root/mappings/mapping.ejs */
// @c4-id: f0118b27-76d8-e840-8c1c-77a2ea9759e5 (mapping)
using Mapster;
using MapsterMapper;
using CodeArchitects.Platform.Common.Collections;
using EShop.Store.Orders.Dto;
using EShop.Store.Orders.Domain.Model;
// <custom:using>
using System;
// </custom:using>
namespace EShop.Store.Orders.Mappings
{
  public class OrderProfile : IRegister
  {
    // <custom:parameters>
    // </custom:parameters>
    private TypeAdapterConfig _config = null!;

    // <custom:register>
    public void Register(TypeAdapterConfig config)
    {
      _config = config;
      // </custom:register>
      MapOrderEntityToOrderDto();
      MapOrderDtoToOrderEntity();
      // <custom:mappings>
      // </custom:mappings>
    }

    public void MapOrderEntityToOrderDto()
    {
      _config.NewConfig<EShop.Store.Orders.Domain.Model.Order, Dto.Order>()
      // <custom:mapFromOrderToOrder>
      // </custom:mapFromOrderToOrder>
      ;
    }

    public void MapOrderDtoToOrderEntity()
    {
      _config.NewConfig<Dto.Order, EShop.Store.Orders.Domain.Model.Order>()
      // <custom:mapFromOrderToOrder>
      // </custom:mapFromOrderToOrder>
      ;
    }

    // <custom:methods>
    // </custom:methods>
  }
}
/* #end-template microservice-root/mappings/mapping.ejs */
