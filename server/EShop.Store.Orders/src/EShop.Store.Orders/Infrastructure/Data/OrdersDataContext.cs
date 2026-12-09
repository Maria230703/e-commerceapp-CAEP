/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/data-context.ejs */
// @c4-id: 5bda9bff-28ed-a89d-8759-2d99f6f45fef (service)
// --inject:USING--
using EShop.Store.Orders.Domain.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using CodeArchitects.Platform.Data.EntityFrameworkCore.Features.Associations;
// --inject:USING--
using System;

#nullable disable

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Orders.Infrastructure.Data
{
  public class OrdersDataContext : DbContext
  {
    public OrdersDataContext(DbContextOptions<OrdersDataContext> options) : base(options)
    // --inject:CLASS_DEFINITION_1--
    { }

    // --inject:PARAMETERS--
    protected readonly IConfiguration _configuration;
    // --inject:PARAMETERS--
    // --inject:CONSTRUCTOR--
    public OrdersDataContext(DbContextOptions<OrdersDataContext> options, IConfiguration configuration) : base(options)
    {
      _configuration = configuration;
    }
    // --inject:CONSTRUCTOR--
    // --inject:DBSET--
    public DbSet<OrderItem> OrderItems { get; set; }
    public DbSet<Order> Orders { get; set; }
    // --inject:DBSET--
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
      base.OnConfiguring(optionsBuilder);
      // --inject:PROVIDER--
      // --inject:PROVIDER--
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      // --inject:ASSOCIATIONS--
      modelBuilder.Entity<Order>(entity =>
      {
        entity.HasMany(x => x.Items).WithOne(x => x.Order).HasForeignKey(x => x.OrderId).Aggregate();
      });
      modelBuilder.Entity<OrderItem>().HasIndex(x => x.OrderId);

      // --inject:ASSOCIATIONS--
    }
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/infrastructure/data-context.ejs */
