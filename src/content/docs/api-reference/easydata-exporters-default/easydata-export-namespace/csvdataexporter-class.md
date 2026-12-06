---
title: CsvDataExporter class
slug: >-
  api-reference/easydata-exporters-default/easydata-export-namespace/csvdataexporter-class
---

An implementation of [EasyData.Export.IDataExporter](/easyquery-net/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) interface, that performs exporting of the data stream to CSV format
```csharp
public class EasyData.Export.CsvDataExporter
    : IDataExporter

```
Package: `EasyData.Exporters.Default` (targets: `netstandard2.0`, `netstandard2.1`)

Assembly: `EasyData.Exporters.Default.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| CsvDataExporter() | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Export([IEasyDataResultSet](/easyquery-net/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream) | `void` | Exports the specified data to the stream. | 
| Export([IEasyDataResultSet](/easyquery-net/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery-net/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `void` | Exports the specified data to the stream. | 
| ExportAsync([IEasyDataResultSet](/easyquery-net/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronical version of [EasyData.Export.CsvDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery-net/api-reference/easydata-exporters-default/easydata-export-namespace/csvdataexporter-class) method. | 
| ExportAsync([IEasyDataResultSet](/easyquery-net/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery-net/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronical version of [EasyData.Export.CsvDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery-net/api-reference/easydata-exporters-default/easydata-export-namespace/csvdataexporter-class) method. | 
| GetContentType() | `string` | Gets the MIME content type of the exporting format. | 
| GetDefaultSettings(`CultureInfo` culture = <span style='color: blue'>null</span>) | [IDataExportSettings](/easyquery-net/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | Gets default settings | 
| GetFileExtension() | `string` | Gets the preferred file extension by the exporting format. | 
| GetFormattedValue(`object` val, [DataType](/easyquery-net/api-reference/easydata-core/easydata-namespace/datatype-enum) dataType, [CsvDataExportSettings](/easyquery-net/api-reference/easydata-exporters-default/easydata-export-namespace/csvdataexportsettings-class) settings, `string` displayFormat) | `string` | Converts string into CVS format. |
