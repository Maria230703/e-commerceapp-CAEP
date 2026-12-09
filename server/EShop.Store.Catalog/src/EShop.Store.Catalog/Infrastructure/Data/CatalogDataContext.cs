/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you. *
 * Do not change injection points please.                 *
\**********************************************************/

/* #begin-template microservice-root/infrastructure/data-context.ejs */
// @c4-id: b137290f-5344-d1c4-33e8-00889978ecd0 (service)
// --inject:USING--
using EShop.Store.Catalog.Domain.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
// --inject:USING--
using System;

#nullable disable

// --inject:CLASS_DEFINITION_1--
namespace EShop.Store.Catalog.Infrastructure.Data
{
  public class CatalogDataContext : DbContext
  {
    public CatalogDataContext(DbContextOptions<CatalogDataContext> options) : base(options)
    // --inject:CLASS_DEFINITION_1--
    { }

    // --inject:PARAMETERS--
    protected readonly IConfiguration _configuration;
    // --inject:PARAMETERS--
    // --inject:CONSTRUCTOR--
    public CatalogDataContext(DbContextOptions<CatalogDataContext> options, IConfiguration configuration) : base(options)
    {
      _configuration = configuration;
    }
    // --inject:CONSTRUCTOR--
    // --inject:DBSET--
    public DbSet<Product> Products { get; set; }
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
      // --inject:ASSOCIATIONS--
    }
    // --inject:CLASS_DEFINITION_2--
  }
}
// --inject:CLASS_DEFINITION_2--
/* #end-template microservice-root/infrastructure/data-context.ejs */
