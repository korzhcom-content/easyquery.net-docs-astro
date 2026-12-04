---
title: EasyQueryExportJob class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryexportjob-class
---

```csharp
public class Korzh.EasyQuery.Services.EasyQueryExportJob
    : EasyQueryJob

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyQueryExportJob() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| FormatType | `string` |  | 
| ModelId | `string` |  | 
| QueryId | `string` |  | 
| QuerySnapshot | `string` | The query to export, saved (together with its extra conditions) when the export was requested,  after all query tuners had been applied in the context of that request.  If set, the job exports this query instead of loading the query by [Korzh.EasyQuery.Services.EasyQueryExportJob.QueryId](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryexportjob-class),  and the query tuners are not called again (there is no HTTP context in a background job). | 
| ResultFileName | `string` |  | 
| ResultFilePath | `string` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ExecuteCoreAsync(`IServiceProvider` services) | `Task` |  |
