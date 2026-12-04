---
title: IDataExporter interface
slug: api-reference/easydata-core/easydata-export-namespace/idataexporter-interface
---

Represents a type used to perform exporting of the data stream to some format (like CSV or PDF)
```csharp
public interface EasyData.Export.IDataExporter

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream) | `void` | Exports the specified data to the stream. | 
| Export([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `void` | Exports the specified data to the stream. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronical version of [EasyData.Export.IDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) method. | 
| ExportAsync([IEasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/ieasydataresultset-interface) data, `Stream` stream, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Asynchronical version of [EasyData.Export.IDataExporter.Export(EasyData.IEasyDataResultSet,System.IO.Stream)](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) method. | 
| GetContentType() | `string` | Gets the MIME content type of the exporting format. | 
| GetDefaultSettings(`CultureInfo` culture = <span style='color: blue'>null</span>) | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | Default settings of the exporter. | 
| GetFileExtension() | `string` | Gets the preferred file extension by the exporting format. |
