---
title: DbContextModelLoader class
slug: >-
  api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-services-namespace/dbcontextmodelloader-class
---

Represents a IModelLoader implementation which allows to load  the model from a DbContext object.  Implements the [Korzh.EasyQuery.Services.IModelLoader](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/imodelloader-interface)
```csharp
public class Korzh.EasyQuery.Services.DbContextModelLoader
    : IModelLoader

```
Package: `Korzh.EasyQuery.EntityFrameworkCore.Relational` (targets: `net10.0`, `net5.0`, `net6.0`, `net8.0`, `net9.0`, `netstandard2.0`, `netstandard2.1`)

Assembly: `Korzh.EasyQuery.EntityFrameworkCore.Relational.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DbContextModelLoader(`IServiceProvider` services, `Func`&lt;`IServiceProvider`, `DbContext`&gt; dbContextResolver) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Services.DbContextModelLoader](/easyquery/docs/api-reference/korzh-easyquery-entityframework6/korzh-easyquery-services-namespace/dbcontextmodelloader-class) class. | 
| DbContextModelLoader(`IServiceProvider` services, `Func`&lt;`IServiceProvider`, `DbContext`&gt; dbContextResolver, [DbContextModelExtractorOptions](/easyquery/docs/api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-entityframeworkcore-namespace/dbcontextmodelextractoroptions-class) options) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Services.DbContextModelLoader](/easyquery/docs/api-reference/korzh-easyquery-entityframework6/korzh-easyquery-services-namespace/dbcontextmodelloader-class) class. | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| _logger | `ILogger`&lt;[DbContextModelLoader](/easyquery/docs/api-reference/korzh-easyquery-entityframework6/korzh-easyquery-services-namespace/dbcontextmodelloader-class)&gt; |  | 
| _options | [DbContextModelExtractorOptions](/easyquery/docs/api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-entityframeworkcore-namespace/dbcontextmodelextractoroptions-class) |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AdjustExtractorOptions(`string` modelId, [DbContextModelExtractorOptions](/easyquery/docs/api-reference/korzh-easyquery-entityframeworkcore-relational/korzh-easyquery-entityframeworkcore-namespace/dbcontextmodelextractoroptions-class) options) | `void` | Allows to adjust the loader options in descendant classes | 
| LoadModelAsync([DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`bool`&gt; | Loads the model from the DbContext object that we get from the DI container.  NB: The model ID is not actually taking into account  since the model is defined by a concrete DbContext type. |
