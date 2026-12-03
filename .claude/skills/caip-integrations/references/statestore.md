# State store as a cache

A `statestore` interaction gives the service a Dapr key-value store, used as a cache in front of
the repository. The repository stays the source of truth.

## Generated

| Concern | Where |
|---|---|
| Dapr component | `server/Dapr/components/<Name>.yml`: `metadata.name` = the node's `name`, `spec.type` = `state.<provider>` from the node's `provider` |
| Registration | `.AddStateStore()` inside `AddDaprInfrastructure()`, `--inject:DAPR--` zone of `App.cs` |
| Backing container | docker-compose and the Aspire AppHost (e.g. Redis with the Dapr sidecar) |

TTL, provider and the other `spec.metadata` settings are properties of the `statestore` node:
change them in the model, never in the component file.

## Rules

- **Resolve once, by a constant.** Inject `IServiceResolver<IStateStore>` and call
  `.Resolve(StateStoreName)` in the constructor, with a `private const string` equal to the
  node's `name` (not the service name; read it from the component file's `metadata.name`).
- **The cache is soft.** Wrap every `IStateStore` call in try/catch, log a warning and fall back
  to the repository: a cache failure never fails the request. `GetAsync<T>` returns `default` on
  a miss; only the try/catch tells a failure apart.
- **One key helper**: a stable `"<entity>:<id>"` key built in one `GetCacheKey` method.
- **Cache-aside reads** of single entities: cache, then repository, then save to the cache. No
  list or query results unless a scenario asks for them.
- **Write-through**: after an insert, update or upsert, save the persisted value to the cache.
- **Invalidate on delete**: every removal path also calls `DeleteAsync` on the key; a cached
  deleted entity is a correctness bug.
- **No concurrency control**: `IStateStore` has no ETag support and the last `SaveAsync` wins.
  Never base a business decision on a cached value's presence or freshness.
- **Cache only what the endpoint already returns**: no secrets, tokens or extra personal data.

## Template

```csharp
private const string StateStoreName = "StateStore";   // server/Dapr/components/StateStore.yml → metadata.name

private readonly IStateStore _stateStore;
private readonly ILogger<ProductService> _logger;

public ProductService(IProductRepository repository, IMapper mapper,
  IServiceResolver<IStateStore> stateStoreResolver, ILogger<ProductService> logger)
{
  // ...
  _stateStore = stateStoreResolver.Resolve(StateStoreName);
  _logger = logger;
}

public async Task<Dto.Product?> ReadById(Guid id, CancellationToken cancellationToken)
{
  string key = GetCacheKey(id);
  Dto.Product? cached = await TryCacheAsync(() => _stateStore.GetAsync<Dto.Product>(key, cancellationToken), key);
  if (cached != null) return cached;

  Dto.Product? result = _mapper.Map<Dto.Product>(await _repository.FindAsync(id, cancellationToken));
  if (result != null) await TryCacheAsync(() => _stateStore.SaveAsync(key, result, cancellationToken), key);
  return result;
}

public async Task Remove(Guid id, CancellationToken cancellationToken)
{
  await _repository.RemoveAsync(id, cancellationToken);
  await TryCacheAsync(() => _stateStore.DeleteAsync(GetCacheKey(id), cancellationToken), GetCacheKey(id));
}

private static string GetCacheKey(Guid id) => $"product:{id}";

private async Task<T?> TryCacheAsync<T>(Func<Task<T>> call, string key)
{
  try { return await call(); }
  catch (Exception ex)
  {
    _logger.LogWarning(ex, "State store unavailable (key: {CacheKey}); using the database.", key);
    return default;
  }
}

private async Task TryCacheAsync(Func<Task> call, string key)
{
  try { await call(); }
  catch (Exception ex) { _logger.LogWarning(ex, "State store unavailable (key: {CacheKey}).", key); }
}
```
