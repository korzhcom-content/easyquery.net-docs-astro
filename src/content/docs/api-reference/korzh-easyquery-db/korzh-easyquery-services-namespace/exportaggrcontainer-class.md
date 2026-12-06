---
title: ExportAggrContainer class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/exportaggrcontainer-class
---

```csharp
public class Korzh.EasyQuery.Services.ExportAggrContainer

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ExportAggrContainer([Query](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) query, `IReadOnlyList`&lt;[EasyDataCol](/easyquery-net/api-reference/easydata-core/easydata-namespace/easydatacol-class)&gt; dataCols, [IDataExportSettings](/easyquery-net/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| CalculateAggrs([EasyDataRow](/easyquery-net/api-reference/easydata-core/easydata-namespace/easydatarow-class) row) | `void` |  | 
| CompareValues(`object` value1, `object` value2) | `bool` |  | 
| GetDefaultDisplayFormat([EasyDataCol](/easyquery-net/api-reference/easydata-core/easydata-namespace/easydatacol-class) col) | `string` |  | 
| ProcessRowAsync([EasyDataRow](/easyquery-net/api-reference/easydata-core/easydata-namespace/easydatarow-class) row, `WriteRowFunc` writeRowFunc, `CancellationToken` ct) | `Task` |  |
