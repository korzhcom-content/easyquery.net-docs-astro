---
title: DbModelXmlSerializer class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodelxmlserializer-class
---

```csharp
public class Korzh.EasyQuery.Db.DbModelXmlSerializer
    : DataModelXmlSerializer

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DbModelXmlSerializer() | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| LoadDbParamsFromReader([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadLinkFromReader([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadLinksFromReader([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadNode([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| LoadOneModelAtrributeFromReader([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadTableFromReader([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlReader` reader) | `void` |  | 
| LoadTablesFromReader([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlReader` reader) | `void` |  | 
| SaveAttributes([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| SaveDbParamsNode([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlWriter` writer) | `void` |  | 
| SaveLinksNode([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlWriter` writer) | `void` |  | 
| SaveNodes([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) options) | `void` |  | 
| SaveTablesNode([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `XmlWriter` writer) | `void` |  |
