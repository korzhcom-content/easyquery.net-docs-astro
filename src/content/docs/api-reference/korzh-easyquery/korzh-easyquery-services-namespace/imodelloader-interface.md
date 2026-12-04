---
title: IModelLoader interface
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/imodelloader-interface
---

Represents a type used to perform model loading.
```csharp
public interface Korzh.EasyQuery.Services.IModelLoader

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| LoadModelAsync([DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`bool`&gt; | Loads the model |
