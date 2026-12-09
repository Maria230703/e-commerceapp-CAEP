/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. Do not modify please.             *
\**********************************************************/

/* #begin-template microservice-root/mappings/mapster-date-only-profile.ejs */
// @c4-id: 5bda9bff-28ed-a89d-8759-2d99f6f45fef (service)
using Mapster;
using System;

namespace EShop.Store.Orders.Mappings;

/// <summary>
/// Mapster mapping configuration for DateTime ↔ DateOnly conversions.
/// </summary>
public class DateOnlyProfile : IRegister
{
  /// <summary>
  /// <![CDATA[Registers DateTime ↔ DateOnly type converters into the provided <see cref="TypeAdapterConfig"/>.]]>
  /// </summary>
  /// <param name="config">The Mapster configuration instance.</param>
  public void Register(TypeAdapterConfig config)
  {
    config.NewConfig<DateTime, DateOnly>()
      .MapWith(src => DateOnly.FromDateTime(src));

    config.NewConfig<DateTime, DateOnly?>()
      .MapWith(src => DateOnly.FromDateTime(src));

    config.NewConfig<DateTime?, DateOnly>()
      .MapWith(src => src.HasValue ? DateOnly.FromDateTime(src.Value) : default);

    config.NewConfig<DateTime?, DateOnly?>()
      .MapWith(src => src.HasValue ? DateOnly.FromDateTime(src.Value) : null);

    config.NewConfig<DateOnly, DateTime>()
      .MapWith(src => src.ToDateTime(default));

    config.NewConfig<DateOnly, DateTime?>()
      .MapWith(src => src.ToDateTime(default));

    config.NewConfig<DateOnly?, DateTime>()
      .MapWith(src => src.HasValue ? src.Value.ToDateTime(default) : default);

    config.NewConfig<DateOnly?, DateTime?>()
      .MapWith(src => src.HasValue ? src.Value.ToDateTime(default) : null);
  }
}