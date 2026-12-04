---
title: EasyDataManager class
slug: api-reference/easydata-core/easydata-services-namespace/easydatamanager-class
---

```csharp
public abstract class EasyData.Services.EasyDataManager
    : IDisposable

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyDataManager(`IServiceProvider` services, [EasyDataOptions](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easydataoptions-class) options) | `void` |  | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| Options | [EasyDataOptions](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easydataoptions-class) |  | 
| Services | `IServiceProvider` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Model | [MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class) |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| CreateRecordAsync(`string` modelId, `string` sourceId, `JObject` props, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`object`&gt; |  | 
| DeleteRecordAsync(`string` modelId, `string` sourceId, `JObject` props, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` |  | 
| Dispose(`bool` disposing) | `void` | Releases unmanaged and - optionally - managed resources. | 
| Dispose() | `void` | Releases unmanaged and - optionally - managed resources. | 
| FetchDatasetAsync(`string` modelId, `string` sourceId, `IEnumerable`&lt;[EasyFilter](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easyfilter-class)&gt; filters = <span style='color: blue'>null</span>, `IEnumerable`&lt;[EasySorter](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easysorter-class)&gt; sorters = <span style='color: blue'>null</span>, `bool` isLookup = False, `Nullable`&lt;`int`&gt; offset = <span style='color: blue'>null</span>, `Nullable`&lt;`int`&gt; fetch = <span style='color: blue'>null</span>, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[EasyDataResultSet](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydataresultset-class)&gt; |  | 
| FetchRecordAsync(`string` modelId, `string` sourceId, `Dictionary`&lt;`string`, `string`&gt; keys, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`object`&gt; |  | 
| GetDefaultSortersAsync(`string` modelId, `string` sourceId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`IEnumerable`&lt;[EasySorter](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easysorter-class)&gt;&gt; |  | 
| GetModelAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class)&gt; |  | 
| GetTotalRecordsAsync(`string` modelId, `string` sourceId, `IEnumerable`&lt;[EasyFilter](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easyfilter-class)&gt; filters = <span style='color: blue'>null</span>, `bool` isLookup = False, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`long`&gt; |  | 
| LoadModelAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` |  | 
| UpdateRecordAsync(`string` modelId, `string` sourceId, `JObject` props, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`object`&gt; |  |
