---
title: AggregationSettings class
slug: >-
  api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class
---

```csharp
public class EasyData.Aggregation.AggregationSettings

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| AggregationSettings() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Aggregates | `List`&lt;[DataAggregate](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/dataaggregate-class)&gt; |  | 
| CaseSensitiveGroups | `bool` |  | 
| Groups | `List`&lt;[DataGroup](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/datagroup-class)&gt; |  | 
| HasAggregates | `bool` |  | 
| HasAggregationData | `bool` |  | 
| HasGrandTotals | `bool` |  | 
| HasGroups | `bool` |  | 
| HasRecordCount | `bool` |  | 
| UseGrandTotals | `bool` |  | 
| UseRecordCount | `bool` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddAggregate(`string` columnId, `string` funcId = SUM) | [AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) |  | 
| AddGroup(`string` name, `String[]` columns) | [AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) |  | 
| Clear() | `void` |  | 
| GetGroups() | `List`&lt;[DataGroup](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/datagroup-class)&gt; |  |
