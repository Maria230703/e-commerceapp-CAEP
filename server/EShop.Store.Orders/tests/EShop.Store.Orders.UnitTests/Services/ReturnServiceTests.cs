using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using EShop.Store.Orders.Application.Services;
using EShop.Store.Orders.Domain.Exceptions;
using EShop.Store.Orders.Domain.Model;
using EShop.Store.Orders.Domain.Repositories;
using EShop.Store.Orders.Dto;
using FluentAssertions;
using System.Linq;
using Moq;
using Xunit;
using DomainOrderStatus = EShop.Store.Orders.Domain.Model.OrderStatus;
using DomainOrder = EShop.Store.Orders.Domain.Model.Order;

namespace EShop.Store.Orders.UnitTests.Services
{
  /// <summary>
  /// Unit tests of the return lookup of the Orders service.
  /// </summary>
  public class ReturnServiceTests
  {
    private sealed class FakeTimeProvider : TimeProvider
    {
      private readonly DateTimeOffset _now;
      public FakeTimeProvider(DateTimeOffset now) => _now = now;
      public override DateTimeOffset GetUtcNow() => _now;
    }

    private static readonly DateTimeOffset Now = new DateTimeOffset(2026, 12, 10, 12, 0, 0, TimeSpan.Zero);

    private static DomainOrder Order(string number, string email, DomainOrderStatus status, int ageDays) => new DomainOrder
    {
      Number = number,
      Status = status,
      PaymentMethod = Domain.Model.PaymentMethod.Card,
      Name = "Maria", Surname = "Rossi", Address = "Via Roma 1", PostalCode = "20100", City = "Milano",
      PhonePrefix = "+39", Phone = "3331234567", Email = email,
      Items = new List<Domain.Model.OrderItem>(),
      CreatedAt = Now.UtcDateTime.AddDays(-ageDays),
    };

    private static ReturnService Service(DomainOrder? stored)
    {
      var orders = new Mock<IOrderRepository>();
      orders.Setup(r => r.FindByNumberAsync(It.IsAny<string>(), It.IsAny<CancellationToken>()))
        .ReturnsAsync((string n, CancellationToken _) => stored is not null && stored.Number == n ? stored : null);
      return new ReturnService(orders.Object, new FakeTimeProvider(Now));
    }

    // §REQ:ORDR-RTRN-LKP-33MYFQ
    [Fact(DisplayName = "service:ReturnService::findOrderForReturn answers only what the form needs")]
    public async Task FindOrderForReturn_AnswersNumberStatusAndEligibility()
    {
      ReturnLookup lookup = await Service(Order("ORD-20261208-EF56GH78", "maria@esempio.it", DomainOrderStatus.Confirmed, 3))
        .FindOrderForReturn("ORD-20261208-EF56GH78", "maria@esempio.it", CancellationToken.None);

      lookup.Number.Should().Be("ORD-20261208-EF56GH78");
      lookup.Status.Should().Be(Dto.OrderStatus.Confirmed);
      lookup.Eligible.Should().BeTrue();
      lookup.IneligibleReason.Should().BeNull();
      typeof(ReturnLookup).GetProperties().Select(p => p.Name).Should().BeEquivalentTo(new[] { "Number", "Status", "Eligible", "IneligibleReason" });
    }

    // §REQ:ORDR-RTRN-LKP-33MYFQ
    [Fact(DisplayName = "service:ReturnService::findOrderForReturn compares the email without case or spaces and the number without spaces or case")]
    public async Task FindOrderForReturn_IsTolerantWithCaseAndSpaces()
    {
      ReturnLookup lookup = await Service(Order("ORD-20261208-EF56GH78", "Maria@Esempio.it", DomainOrderStatus.Confirmed, 3))
        .FindOrderForReturn("  ord-20261208-ef56gh78 ", "  maria@esempio.IT ", CancellationToken.None);

      lookup.Number.Should().Be("ORD-20261208-EF56GH78");
    }

    // §REQ:ORDR-RTRN-LKP-33MYFQ
    [Theory(DisplayName = "service:ReturnService::findOrderForReturn the 14 days run from the order date")]
    [InlineData(14, true, null)]
    [InlineData(15, false, "expired")]
    [InlineData(30, false, "expired")]
    public async Task FindOrderForReturn_AppliesTheFourteenDayTerm(int ageDays, bool eligible, string? reason)
    {
      ReturnLookup lookup = await Service(Order("ORD-1", "a@b.it", DomainOrderStatus.Confirmed, ageDays))
        .FindOrderForReturn("ORD-1", "a@b.it", CancellationToken.None);

      lookup.Eligible.Should().Be(eligible);
      lookup.IneligibleReason.Should().Be(reason);
    }

    // §REQ:ORDR-RTRN-LKP-33GRBG
    [Theory(DisplayName = "service:ReturnService::findOrderForReturn an order awaiting payment is never eligible")]
    [InlineData(3)]
    [InlineData(30)]
    public async Task FindOrderForReturn_AwaitingPayment_IsUnpaid(int ageDays)
    {
      ReturnLookup lookup = await Service(Order("ORD-2", "a@b.it", DomainOrderStatus.AwaitingPayment, ageDays))
        .FindOrderForReturn("ORD-2", "a@b.it", CancellationToken.None);

      lookup.Eligible.Should().BeFalse();
      lookup.IneligibleReason.Should().Be("unpaid");
      lookup.Status.Should().Be(Dto.OrderStatus.AwaitingPayment);
    }

    // §REQ:ORDR-RTRN-LKP-4K6BBP
    [Theory(DisplayName = "service:ReturnService::findOrderForReturn a wrong pair gives the same not-found error")]
    [InlineData("ORD-3", "altra@mail.it")]
    [InlineData("ORD-999", "a@b.it")]
    [InlineData("", "a@b.it")]
    [InlineData("ORD-3", "")]
    [InlineData(null, null)]
    public async Task FindOrderForReturn_WrongPair_IsNotFound(string? number, string? email)
    {
      Func<Task> act = () => Service(Order("ORD-3", "a@b.it", DomainOrderStatus.Confirmed, 1))
        .FindOrderForReturn(number!, email!, CancellationToken.None);

      await act.Should().ThrowAsync<ReturnOrderNotFoundException>();
    }
  }
}
