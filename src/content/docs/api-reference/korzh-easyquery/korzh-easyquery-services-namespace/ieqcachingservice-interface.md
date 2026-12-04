---
title: IEqCachingService interface
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqcachingservice-interface
---

Represents a general caching service
```csharp
public interface Korzh.EasyQuery.Services.IEqCachingService

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| GetValue(`string` key) | `string` | Gets the item associated with this key if present. | 
| PutValue(`string` key, `string` value) | `void` | Puts the value to the cache |
