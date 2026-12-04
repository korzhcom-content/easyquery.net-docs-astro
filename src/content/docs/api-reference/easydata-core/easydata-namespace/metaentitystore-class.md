---
title: MetaEntityStore class
slug: api-reference/easydata-core/easydata-namespace/metaentitystore-class
---

Represents storage of entities
```csharp
public class EasyData.MetaEntityStore
    : MetaEntityList

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| MetaEntityStore([MetaEntity](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metaentity-class) parentEntity) | `void` | Initializes a new instance of the `EntityStore` class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Model | [MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class) | Gets the model. | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| InsertItem(`int` index, [MetaEntity](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metaentity-class) item) | `void` | Inserts an element into the `System.Collections.ObjectModel.Collection'1` at the specified index. | 
| OnEntityInsertion([MetaEntity](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metaentity-class) entity, `int` index) | `void` | Called on entity's insertion. | 
| ReadFromJsonAsync(`JsonReader` reader, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Reads the list of entities from JSON (asynchronous way). | 
| WriteToJsonAsync(`JsonWriter` writer, [BitOptions](/easyquery/docs/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Writes the list of entities to JSON (asynchronous way). |
