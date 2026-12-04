---
title: EasyFilter class
slug: api-reference/easydata-core/easydata-services-namespace/easyfilter-class
---

```csharp
public abstract class EasyData.Services.EasyFilter

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyFilter([MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class) model) | `void` |  | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| Model | [MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class) |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Apply([MetaEntity](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metaentity-class) entity, `bool` isLookup, `object` data) | `object` |  | 
| ReadFromJsonAsync(`JsonReader` reader, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` |  |
