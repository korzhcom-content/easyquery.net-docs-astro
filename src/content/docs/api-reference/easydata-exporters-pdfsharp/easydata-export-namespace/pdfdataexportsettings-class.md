---
title: PdfDataExportSettings class
slug: >-
  api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class
---

Represents different settings used during exporting to PDF
```csharp
public class EasyData.Export.PdfDataExportSettings
    : BasicDataExportSettings

```
Package: `EasyData.Exporters.PdfSharp` (targets: `netstandard2.0`, `netstandard2.1`)

Assembly: `EasyData.Exporters.PdfSharp.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| PdfDataExportSettings() | `void` | Initializes a new instance of the[EasyData.Export.PdfDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class) class. | 
| PdfDataExportSettings(`CultureInfo` culture) | `void` | Initializes a new instance of the[EasyData.Export.PdfDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| FlexiblePageSize | `bool` | Gets or sets the value indicating whether we can set custom page size if the table width exceeds the page width | 
| Margins | `ValueTuple`&lt;`Int16`, `Int16`, `Int16`, `Int16`&gt; | Page margins (in millimeters) | 
| MinColWidth | `int` | Minimum width of columns (in millimeters) | 
| Orientation | `Orientation` | Orientation of the page | 
| PageFormat | `PageFormat` | Format of the page | 


### Static Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Default | [PdfDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class) | Returns the default instance of [EasyData.Export.PdfDataExportSettings](/easyquery/docs/api-reference/easydata-exporters-pdfsharp/easydata-export-namespace/pdfdataexportsettings-class). |
