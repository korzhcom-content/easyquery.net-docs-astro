---
title: EasyQueryOptionsExtensionsEfCoreIdentity class
slug: >-
  api-reference/korzh-easyquery-entityframeworkcore-identity/korzh-easyquery-services-namespace/easyqueryoptionsextensionsefcoreidentity-class
---

Contains several extension methods for EasyQueryOptions  which allow to tune up the EasyQuery manager and middleware  in case of using them with EntityFrameworkCore and ASP.NET Core Identity
```csharp
public static class Korzh.EasyQuery.Services.EasyQueryOptionsExtensionsEfCoreIdentity

```
Package: `Korzh.EasyQuery.EntityFrameworkCore.Identity` (targets: `net10.0`, `net5.0`, `net6.0`, `net8.0`, `net9.0`, `netstandard2.0`, `netstandard2.1`)

Assembly: `Korzh.EasyQuery.EntityFrameworkCore.Identity.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| UseDbContextWithoutIdentity(<span style='color: blue'>this</span> [EasyQueryOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) options, `Action`&lt;[DbContextModelExtractorOptions](/easyquery/docs/api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-entityframeworkcore-namespace/dbcontextmodelextractoroptions-class)&gt; configurator = <span style='color: blue'>null</span>) | `void` | Registers the model loader and connection resolver  based on the DbContext type passed in a type parameter.  Ignores all ASP.NET Core Identity store types,  like `Microsoft.AspNetCore.Identity.IdentityUser'1`, `Microsoft.AspNetCore.Identity.IdentityRole'1` etc. | 
| UseDbContextWithoutIdentity(<span style='color: blue'>this</span> [EasyQueryOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) options, `Func`&lt;`IServiceProvider`, `DbContext`&gt; dbContextResolver, `Action`&lt;[DbContextModelExtractorOptions](/easyquery/docs/api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-entityframeworkcore-namespace/dbcontextmodelextractoroptions-class)&gt; configurator = <span style='color: blue'>null</span>) | `void` | Registers the model loader and connection resolver  based on the DbContext type passed in a type parameter.  Ignores all ASP.NET Core Identity store types,  like `Microsoft.AspNetCore.Identity.IdentityUser'1`, `Microsoft.AspNetCore.Identity.IdentityRole'1` etc. |
