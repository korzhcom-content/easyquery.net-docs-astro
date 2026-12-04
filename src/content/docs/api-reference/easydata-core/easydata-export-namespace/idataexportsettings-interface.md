---
title: IDataExportSettings interface
slug: >-
  api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface
---

Represents some settings used during exporting operations
```csharp
public interface EasyData.Export.IDataExportSettings

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Aggregation | [AggregationSettings](/easyquery/docs/api-reference/easydata-core/easydata-aggregation-namespace/aggregationsettings-class) |  | 
| BeforeRowAdded | `Func`&lt;[EasyDataRow](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatarow-class), `BeforeRowAddedCallback`, `CancellationToken`, `Task`&gt; |  | 
| BeforeRowInsert | `Func`&lt;[EasyDataRow](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatarow-class), `WriteRowFunc`, `CancellationToken`, `Task`&gt; | Gets or sets the callback functions that is called for each exported row before its insertion. | 
| ColumnFilter | `Func`&lt;[EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class), `bool`&gt; | Filter columns during export | 
| Culture | `CultureInfo` | The culture. | 
| Description | `string` | The description | 
| PreserveFormatting | `bool` | Gets or sets value indicating whether the exporter should preserve the formatting in the original value | 
| RowFilter | `Func`&lt;[EasyDataRow](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatarow-class), `bool`&gt; | Filter rows during export | 
| RowLimit | `int` |  | 
| ShowColumnNames | `bool` | Gets or sets a value indicating whether column names should be included into export result. | 
| ShowDatasetInfo | `bool` | Gets or sets value indicating whether title and description will be shown | 
| Title | `string` | The title |
