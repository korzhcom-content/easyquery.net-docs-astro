---
title: AggregatesContainer class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggregatescontainer-class
---

```csharp
public class Korzh.EasyQuery.Services.AggregatesContainer

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| AggregatesContainer([Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) query, `IReadOnlyList`&lt;[EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class)&gt; dataCols, [AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) aggrSettings, `AggrLevelData[]` levels) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| CompareValues(`object` value1, `object` value2) | `bool` |  | 
| ProcessRowAsync([EasyDataRow](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatarow-class) row, `WriteRowFunc` writeRowFunc, `CancellationToken` ct) | `Task` |  | 


### Static Fields

| Name | Type | Description | 
| --- | --- | --- | 
| RecCountColumnId | `string` |  |
