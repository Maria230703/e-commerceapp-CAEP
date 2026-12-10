using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CodeArchitects.Platform.Data;
using EShop.Store.Catalog.Application.Services;
using EShop.Store.Catalog.Domain.Repositories;
using EShop.Store.Catalog.Infrastructure.Data;
using FluentAssertions;
using Mapster;
using MapsterMapper;
using Moq;
using Xunit;
using DomainModel = EShop.Store.Catalog.Domain.Model;
using Dto = EShop.Store.Catalog.Dto;

namespace EShop.Store.Catalog.UnitTests.Services
{
  /// <summary>
  /// Unit tests of the Catalog product service and of its seed.
  /// </summary>
  public class ProductServiceTests
  {
    private sealed class RecordingSeeder : ISeeder
    {
      public List<object> Seeded { get; } = new List<object>();

      public void Seed<TEntity>(IEnumerable<TEntity> entities) where TEntity : class => Seeded.AddRange(entities);
    }

    private static List<DomainModel.Product> SeededProducts()
    {
      var seeder = new RecordingSeeder();
      new CatalogDataSeed().Seed(seeder);
      return seeder.Seeded.OfType<DomainModel.Product>().ToList();
    }

    private static ProductService CreateService()
    {
      List<DomainModel.Product> products =SeededProducts().OrderBy(p => p.SortOrder).ToList();
      var repository = new Mock<IProductRepository>();
      repository
        .Setup(r => r.GetAllOrderedAsync(It.IsAny<CancellationToken>()))
        .ReturnsAsync(products);
      repository
        .Setup(r => r.FindBySlugAsync(It.IsAny<string>(), It.IsAny<CancellationToken>()))
        .ReturnsAsync((string slug, CancellationToken _) => products.FirstOrDefault(p => p.Slug == slug));
      repository
        .Setup(r => r.FindAsync(It.IsAny<Guid>(), It.IsAny<CancellationToken>()))
        .ReturnsAsync((Guid id, CancellationToken _) => products.FirstOrDefault(p => p.Id == id));

      var config = new TypeAdapterConfig();
      config.Scan(typeof(ProductService).Assembly);
      return new ProductService(repository.Object, new Mapper(config));
    }

    // §REQ:CTLG-SRVC-43SHQF
    [Theory(DisplayName = "service:ProductService::getProducts all six in featured order")]
    [InlineData("lampada-lume", "Lampada Lume", Dto.ProductCategory.Arredo, 8900)]
    [InlineData("specchio-orbita", "Specchio Orbita", Dto.ProductCategory.Arredo, 11900)]
    [InlineData("portavaso-trama", "Portavaso Trama", Dto.ProductCategory.Arredo, 4500)]
    [InlineData("vaso-duna", "Vaso Duna", Dto.ProductCategory.Oggettistica, 3400)]
    [InlineData("candela-vaniglia", "Candela Vaniglia", Dto.ProductCategory.Oggettistica, 2200)]
    [InlineData("cornice-atelier", "Cornice Atelier", Dto.ProductCategory.Cornici, 2900)]
    public async Task GetProducts_ReturnsSixProductsInFeaturedOrder(string slug, string name, Dto.ProductCategory category, int priceCents)
    {
      List<Dto.Product> all = (await CreateService().GetProducts(null, null, CancellationToken.None)).ToList();

      all.Should().HaveCount(6);
      all.Select(p => p.Slug).Should().Equal(
        "lampada-lume", "specchio-orbita", "portavaso-trama", "vaso-duna", "candela-vaniglia", "cornice-atelier");
      Dto.Product product = all.Single(p => p.Slug == slug);
      product.Name.Should().Be(name);
      product.Category.Should().Be(category);
      product.PriceCents.Should().Be(priceCents);
    }

    // §REQ:CTLG-SRVC-8B5GES
    [Theory(DisplayName = "service:ProductService::getProducts filtered by category")]
    [InlineData(Dto.ProductCategory.Arredo, 3)]
    [InlineData(Dto.ProductCategory.Oggettistica, 2)]
    [InlineData(Dto.ProductCategory.Cornici, 1)]
    public async Task GetProducts_FiltersByCategory(Dto.ProductCategory category, int count)
    {
      var result = (await CreateService().GetProducts(category, null, CancellationToken.None)).ToList();

      result.Should().HaveCount(count);
      result.Should().OnlyContain(p => p.Category == category);
    }

    // §REQ:CTLG-SRVC-6U5BVS
    [Theory(DisplayName = "service:ProductService::getProducts searched by text")]
    [InlineData("lume", "Lampada Lume")]
    [InlineData("CERAMICA", "Vaso Duna")]
    [InlineData("rattan", "Portavaso Trama")]
    [InlineData("zzz", "")]
    public async Task GetProducts_SearchesNameAndDescriptionCaseInsensitive(string search, string expectedNames)
    {
      var result = (await CreateService().GetProducts(null, search, CancellationToken.None)).ToList();

      string[] expected = expectedNames.Length == 0 ? new string[0] : expectedNames.Split(", ");
      result.Select(p => p.Name).Should().Equal(expected);
    }

    // §REQ:CTLG-SRVC-5HUGDG
    [Theory(DisplayName = "service:ProductService::getProductBySlug information fields")]
    [InlineData("lampada-lume", "Paralume in lino e base in metallo. Luce calda e diffusa.", "altezza 45 cm, diametro paralume 28 cm, diametro base 16 cm", "lino, metallo, porta lampadina in acciaio inox", null)]
    [InlineData("specchio-orbita", "Specchio tondo con bordo sottile in metallo.", "diametro 100 cm", "metallo, vetro, retro in truciolato", null)]
    [InlineData("portavaso-trama", "Intreccio in rattan naturale con fondo impermeabile.", "diametro esterno 34 cm, diametro interno 27 cm, altezza 33 cm", "rattan naturale, fondo impermeabile", null)]
    [InlineData("vaso-duna", "Ceramica smaltata a mano con finitura opaca.", "altezza 30 cm, diametro pancia 22 cm, imboccatura 13 cm, base 11 cm", "ceramica smaltata", "bianco latte e arancione")]
    [InlineData("candela-vaniglia", "Cera vegetale in vasetto di vetro riutilizzabile.", "altezza 10 cm, diametro 8,5 cm, peso della cera 275 g", "cera vegetale, vasetto in vetro", null)]
    [InlineData("cornice-atelier", "Profilo in plastica con vetro antiriflesso.", "40 x 60 cm", "plastica, vetro antiriflesso, retro in sughero, ganci in acciaio", null)]
    public async Task GetProductBySlug_ReturnsInformationFields(string slug, string description, string dimensions, string materials, string? color)
    {
      Dto.Product product = await CreateService().GetProductBySlug(slug, CancellationToken.None);

      product.Description.Should().Be(description);
      product.Dimensions.Should().Be(dimensions);
      product.Materials.Should().Be(materials);
      product.Color.Should().Be(color);
      product.Origin.Should().Be("Made in Italy");
    }

    // §REQ:CTLG-SRVC-6MKQSC
    [Theory(DisplayName = "service:ProductService::getProductBySlug gallery photos")]
    [InlineData("lampada-lume", 4)]
    [InlineData("specchio-orbita", 2)]
    [InlineData("portavaso-trama", 3)]
    [InlineData("vaso-duna", 3)]
    [InlineData("candela-vaniglia", 3)]
    [InlineData("cornice-atelier", 2)]
    public async Task GetProductBySlug_ListsGalleryUrlsInOrder(string slug, int photos)
    {
      Dto.Product product = await CreateService().GetProductBySlug(slug, CancellationToken.None);

      product.ImageUrls.Should().HaveCount(photos);
      product.ImageUrls.Should().Equal(Enumerable.Range(1, photos).Select(n => $"/assets/product-images/{slug}-{n}.jpg"));
    }

    // §REQ:CTLG-SRVC-9ESTH5
    [Theory(DisplayName = "service:ProductService::product badges in the list and in the single read")]
    [InlineData("lampada-lume", "Design")]
    [InlineData("specchio-orbita", "Novità")]
    [InlineData("portavaso-trama", "Artigianale")]
    [InlineData("vaso-duna", "Naturale")]
    [InlineData("candela-vaniglia", "Profumata")]
    [InlineData("cornice-atelier", "Elegante")]
    public async Task Products_CarryTheirBadge_InListAndSingleRead(string slug, string badge)
    {
      Dto.Product single = await CreateService().GetProductBySlug(slug, CancellationToken.None);
      var list = (await CreateService().GetProducts(null, null, CancellationToken.None)).ToList();

      single.Badge.Should().Be(badge);
      list.Single(p => p.Slug == slug).Badge.Should().Be(badge);
    }

    // §REQ:CTLG-SRVC-7TNSEP
    [Fact(DisplayName = "service:ProductService::getProductBySlug unknown slug")]
    public async Task GetProductBySlug_UnknownSlug_IsNotFound()
    {
      Func<Task> act = () => CreateService().GetProductBySlug("divano-che-non-esiste", CancellationToken.None);

      await act.Should().ThrowAsync<KeyNotFoundException>();
    }

    // §REQ:CTLG-SRVC-7TNSEP
    [Fact(DisplayName = "service:ProductService::getProductById unknown id")]
    public async Task GetProductById_UnknownId_IsNotFound()
    {
      Func<Task> act = () => CreateService().GetProductById(Guid.NewGuid(), CancellationToken.None);

      await act.Should().ThrowAsync<KeyNotFoundException>();
    }

    // §REQ:CTLG-SRVC-8PVAFR
    [Fact(DisplayName = "service:ProductService::seed is idempotent by fixed ids")]
    public void Seed_UsesFixedDistinctIdsAndSlugs()
    {
      List<DomainModel.Product> first = SeededProducts();
      List<DomainModel.Product> second = SeededProducts();

      first.Should().HaveCount(6);
      first.Select(p => p.Id).Should().OnlyHaveUniqueItems().And.NotContain(Guid.Empty);
      first.Select(p => p.Slug).Should().OnlyHaveUniqueItems();
      second.Select(p => p.Id).Should().Equal(first.Select(p => p.Id));
    }
  }
}
