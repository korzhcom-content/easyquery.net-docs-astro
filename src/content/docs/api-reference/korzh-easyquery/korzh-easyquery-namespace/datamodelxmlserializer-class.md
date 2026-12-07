---
title: DataModelXmlSerializer class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodelxmlserializer-class
---

```csharp
public class Korzh.EasyQuery.DataModelXmlSerializer
    : IDataModelSerializer

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DataModelXmlSerializer() | `void` |  | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| Factory | [XmlSerializerFactory](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/xmlserializerfactory-class) |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| LoadDisplayFormats([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadDMEOptions([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadEntitiesFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadFromFile([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` path, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| LoadFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| LoadFromStream([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `Stream` stream, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| LoadFromString([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` content, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| LoadModelAtrributesFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadNode([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| LoadOneModelAtrributeFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadOneOperatorFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadOneValueEditorFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadOperatorsFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadValueEditorsFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| SaveAttributes([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| SaveDataFormats([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer) | `void` |  | 
| SaveDMEOptions([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer) | `void` |  | 
| SaveNodes([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| SaveToFile([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` path, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| SaveToStream([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `Stream` stream, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  | 
| SaveToString([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `string` |  | 
| SaveToWriter([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options = <span style='color: blue'>null</span>) | `void` |  |
