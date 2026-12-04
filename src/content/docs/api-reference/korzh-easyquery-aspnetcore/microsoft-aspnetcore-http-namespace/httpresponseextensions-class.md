---
title: HttpResponseExtensions class
slug: >-
  api-reference/korzh-easyquery-aspnetcore/microsoft-aspnetcore-http-namespace/httpresponseextensions-class
---

Class HttpResponseExtensions.
```csharp
public static class Microsoft.AspNetCore.Http.HttpResponseExtensions

```
Package: `Korzh.EasyQuery.AspNetCore` (targets: `net10.0`, `net5.0`, `net6.0`, `net8.0`, `net9.0`, `netcoreapp3.1`, `netstandard2.0`)

Assembly: `Korzh.EasyQuery.AspNetCore.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| WriteJsonAsync(<span style='color: blue'>this</span> `HttpResponse` response, `object` data, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Serializes and object to JSON and writes it to the HTTP response. | 
| WriteObjectAsync(<span style='color: blue'>this</span> `JsonWriter` jsonWriter, `object` data, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Serializes and object to JSON and writes it to the JsonWriter. | 
| WriteResultSetAsync(<span style='color: blue'>this</span> `JsonWriter` jsonWriter, [IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface) resultSet, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Serializes result set to JSON and writes it to the JsonWriter. |
