---
title: EasyQueryManagerExtensions class
slug: >-
  api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyquerymanagerextensions-class
---

Contains several useful extension methods for working with EasyQuery types in ASP.NET Core applications
```csharp
public static class Korzh.EasyQuery.AspNetCore.EasyQueryManagerExtensions

```
Package: `Korzh.EasyQuery.AspNetCore` (targets: `net10.0`, `net5.0`, `net6.0`, `net8.0`, `net9.0`, `netcoreapp3.1`, `netstandard2.0`)

Assembly: `Korzh.EasyQuery.AspNetCore.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ReadRequestContentFromStreamAsync(<span style='color: blue'>this</span> [EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) manager, `string` modelId, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Loads all request's data (like query, options, etc) from the stream. |
