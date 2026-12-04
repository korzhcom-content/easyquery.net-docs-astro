---
title: PdfDataExporter class
slug: >-
  api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexporter-class
---

An implementation of [EasyData.Export.IDataExporter](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) interface, that performs exporting of the data stream to PDF format
```csharp
public class EasyData.Export.PdfDataExporter
    : IDataExporter

```
Package: `EasyData.Exporters.PdfSharp` (targets: `netstandard2.0`, `netstandard2.1`)

Assembly: `EasyData.Exporters.PdfSharp.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| PdfDataExporter() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| DefaultSettings | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | The default settings. | 
| ExportSettings | [PdfDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class) | Gets the current export settings that are passed in the ExportAsync method | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ApplyStyles(`Document` document) | `void` | Apply styles for pdf document | 
| DrawCell(`Cell` cell, `string` value, [EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class) column, `bool` isExtra) | `Paragraph` |  | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream) | `void` | Exports the specified data to the stream. | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `void` | Exports the specified data to the stream. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronous version of [EasyData.Export.PdfDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexporter-class) method. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronous version of [EasyData.Export.PdfDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexporter-class) method. | 
| FormatCell(`Cell` cell, [EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class) column, `bool` isExtra) | `void` |  | 
| GetContentType() | `string` | Gets the MIME content type of the exporting format. | 
| GetDefaultSettings(`CultureInfo` culture = <span style='color: blue'>null</span>) | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | Gets default settings | 
| GetFileExtension() | `string` | Gets the preferred file extension by the exporting format. | 
| MapCellValue(`string` value, [EasyDataCol](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacol-class) column) | `string` |  |
