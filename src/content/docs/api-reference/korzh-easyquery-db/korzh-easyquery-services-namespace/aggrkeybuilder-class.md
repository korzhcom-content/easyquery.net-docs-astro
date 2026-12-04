---
title: AggrKeyBuilder class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggrkeybuilder-class
---

```csharp
public class Korzh.EasyQuery.Services.AggrKeyBuilder

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| AggrKeyBuilder([AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) aggrSettings, `List`&lt;[DataGroup](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/datagroup-class)&gt; groups, `Dictionary`&lt;`string`, `int`&gt; colIdIndex) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| BuildKey([EasyDataRow](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatarow-class) row, `int` level) | [AggrGroupKey](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggrgroupkey-class) |  |
