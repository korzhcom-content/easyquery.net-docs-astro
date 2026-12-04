---
title: ExcelDataExporter class
slug: >-
  api-reference/easydata-exporters-closedxml/easydata-export-namespace/exceldataexporter-class
---

An implementation of [EasyData.Export.IDataExporter](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) interface, that performs exporting of the data stream to PDF format
```csharp
public class EasyData.Export.ExcelDataExporter
    : IDataExporter

```
Package: `EasyData.Exporters.ClosedXML` (targets: `netstandard2.0`, `netstandard2.1`)

Assembly: `EasyData.Exporters.ClosedXML.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ExcelDataExporter() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| DefaultSettings | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | The default settings. | 
| ExportSettings | [ExcelDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-closedxml/easydata-export-namespace/exceldataexportsettings-class) | Gets the current export settings passed in the ExportAsync method. | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream) | `void` | Exports the specified data to the stream. | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `void` | Exports the specified data to the stream. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronous version of [EasyData.Export.ExcelDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-exporters-closedxml/easydata-export-namespace/exceldataexporter-class) method. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronous version of [EasyData.Export.ExcelDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-exporters-closedxml/easydata-export-namespace/exceldataexporter-class) method. | 
| GetContentType() | `string` | Gets the MIME content type of the exporting format. | 
| GetDefaultSettings(`CultureInfo` culture = <span style='color: blue'>null</span>) | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | Gets default settings | 
| GetFileExtension() | `string` | Gets the preferred file extension by the exporting format. | 
| WriteCellValue(`IXLCell` cell, `object` value, `XLDataType` xlDataType, [EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class) column) | `void` |  |
