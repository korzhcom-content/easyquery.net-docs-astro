---
title: IDataExportTuner interface
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/idataexporttuner-interface
---

Defines the interaces for "data export tuner" classes
```csharp
public interface Korzh.EasyQuery.Services.IDataExportTuner

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Tune([EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) manager, `string` format, [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) settings) | `bool` | Allows to tune the export settings before flushing the data. |
