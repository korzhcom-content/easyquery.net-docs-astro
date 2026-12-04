---
title: EasyQueryManagerExtensions class
slug: >-
  api-reference/korzh-easyquery-aspnet4/korzh-easyquery-aspnet-namespace/easyquerymanagerextensions-class
---

Contains several useful extension methods for working with EasyQuery types in ASP.NET applications
```csharp
public static class Korzh.EasyQuery.AspNet.EasyQueryManagerExtensions

```
Package: `Korzh.EasyQuery.AspNet4` (targets: `net461`)

Assembly: `Korzh.EasyQuery.AspNet4.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ReadRequestContentFromStreamAsync(<span style='color: blue'>this</span> [EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) manager, `string` modelId, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Loads all reaquest's data (like query, options, etc) from the stream. |
