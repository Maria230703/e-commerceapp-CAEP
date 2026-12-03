# Messaging between services

`CodeArchitects.Platform.Messaging` is a code-first layer over Dapr pub/sub. Use it exclusively:
never `DaprClient.PublishEventAsync` or other raw Dapr APIs for this.

```csharp
public interface IMessageBus
{
  Task SendAsync<TMessage>(TMessage message, CancellationToken cancellationToken = default);
}

public interface IMessageHandler<TMessage>
{
  Task HandleAsync(TMessage message, CancellationToken cancellationToken);
}
```

## Generated

| Artifact | File | Strategy | Content |
|---|---|---|---|
| Message | `Domain/Messaging/<Message>.cs` | Merge | `[Message]` class, one property per modelled field; zones `custom:using`, `custom:fields` |
| Handler | `Infrastructure/Handlers/<Handler>Handler.cs` | Inject | `[MessageHandler(Bus = "...")]` class implementing `IMessageHandler<TMessage>`; only the class signature and closing brace sit in the `CLASS_DEFINITION` zones, the body is yours |

Wiring, in the `--inject:DAPR--` zone of `App.cs`:

```csharp
builder.Services.AddDaprInfrastructure(cfg => cfg.SetConfiguration(builder.Configuration))
  .AddMessaging(options => options.ScanAssemblyOfType<SomeHandler>()
    .Configure(config => config.DefaultBus = "RabbitMq")
    .ConfigureMessaging(builder.Configuration));
```

- Handlers are discovered by the assembly scan: never register an `IMessageHandler<T>` by hand.
- The pub/sub component (e.g. `server/Dapr/components/RabbitMq.yml`) is shared by the services:
  never create one per message.
- Routing (bus, topic) is fixed by the model and the generated `[MessageHandler(Bus = …)]`:
  never pass a topic or a bus at the `SendAsync` call.
- A message is modelled and generated separately in each service that uses it (same name and
  fields, different namespace): never extract a shared contracts project.
- A `[MessageHandler]` belongs only on the receiving service; one on the sender is a model
  issue.

## Receiving

A generated handler has no `HandleAsync`: the build fails on the missing interface member until
you write it, with the real body, never a `NotImplementedException`. Fields, constructor and
`HandleAsync` go outside the `CLASS_DEFINITION` markers; `using` directives after the closing
`USING` marker.

```csharp
public class OrderPlacedHandler : IMessageHandler<OrderPlaced>
{
  private readonly IStockService _stock;
  private readonly IMessageBus _bus;   // only when the handler sends a follow-up message

  public OrderPlacedHandler(IStockService stock, IMessageBus bus)
  {
    _stock = stock;
    _bus = bus;
  }

  public async Task HandleAsync(OrderPlaced message, CancellationToken cancellationToken)
  {
    await _stock.ReserveAsync(message.OrderId, message.Lines, cancellationToken);
    await _bus.SendAsync(new StockReserved { OrderId = message.OrderId }, cancellationToken);
  }
}
```

## Sending

Inject `IMessageBus` where the message originates: a domain service, or a controller (field in
`custom:parameters`, assignment in `custom:constructor`), then:

```csharp
await _bus.SendAsync(new PlaceOrder { CustomerId = customerId }, cancellationToken);
```

- The message class must exist as a generated `Domain/Messaging/*.cs` in this service.
- `SendAsync` returns no response: a reply is another message, handled on this side.
- Validate external input at the controller before building a message from it.
