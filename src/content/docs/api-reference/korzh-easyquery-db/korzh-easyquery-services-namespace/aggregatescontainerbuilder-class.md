---
title: AggregatesContainerBuilder class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggregatescontainerbuilder-class
---

```csharp
public class Korzh.EasyQuery.Services.AggregatesContainerBuilder
    : IAggregatesContainerBuilder

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| AggregatesContainerBuilder([EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) manager, `IReadOnlyList`&lt;[EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class)&gt; dataCols, [AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) aggrSettings) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| BuildAsync(`CancellationToken` ct) | `Task`&lt;[AggregatesContainer](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggregatescontainer-class)&gt; |  | 
| BuildLevelData(`int` level, [IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface) data) | [AggrLevelData](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-services-namespace/aggrleveldata-class) |  | 
| GetAuxManager() | [EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) |  |
