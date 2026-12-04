---
title: EasyQueryManager class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class
---

Provides basic functionality for managing different EasyQuery operations and to process the AJAX requests from EasyQuery JavaScript widgets.  This class is abstract and it implements only the most common features.  The descendants of this class provides more concrete implementation of the model loading and query generation
```csharp
public abstract class Korzh.EasyQuery.Services.EasyQueryManager
    : IDisposable

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyQueryManager() | `void` | Initializes a new instance of the [Korzh.EasyQuery.Services.EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) class. | 
| EasyQueryManager([EasyQueryOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) options) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Services.EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) class. | 
| EasyQueryManager([EasyQueryOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) options, `IServiceProvider` services) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Services.EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) class. | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| PreFetchTuners | `List`&lt;[IEasyQueryManagerTuner](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieasyquerymanagertuner-interface)&gt; | The list of tuners which are called before the query execution | 
| Services | `IServiceProvider` | A reference to the `System.IServiceProvider` object which allows you to access the DI container | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| AuxData | `object` | Contains any auxiliary data that should be passed to the client with a response. | 
| CachingService | [IEqCachingService](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqcachingservice-interface) | Get or sets a caching service | 
| Chunk | [ChunkSettings](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/chunksettings-class) | Holds different pagination settings. | 
| ClientData | `Dictionary`&lt;`string`, `object`&gt; | Gets a dictionary which contains all the data received from the client-side. | 
| DefaultModelId | `string` | Gets or sets the default name of the model.  This model will loaded automatically if the name was not indicated explicitly | 
| ExportRowLimit | `int` |  | 
| IsAuxiliary | `bool` | Indicates whether this copy of manager is an auxiliary one (created for an auxiliary request).  We don't call some tuners for auxiliary requests | 
| Meta | [DataFetchMeta](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/datafetchmeta-class) | Defines some meta-data collected on query processing/execution (like like Total Number of Records). | 
| Model | [DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) | Gets the current model.  The value of this property is set on the first call of GetModel method. | 
| ModelIsLoaded | `bool` | Determines whether model is loaded | 
| ModelLoader | [IModelLoader](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/imodelloader-interface) | Gets or sets the model loader - an implementation of [Korzh.EasyQuery.Services.IModelLoader](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/imodelloader-interface) inteface. | 
| ModelTuner | `Action`&lt;[EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class)&gt; | Gets or sets the model tuner - a function which allows you to make some changes in the model after its loading. | 
| Options | [EasyQueryOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) | Gets the manager's options. | 
| Query | [Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) | Gets the current query.  The value of this property is set on the first call of GetQueryAsync method. | 
| QueryBuilder | [IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) | Returns QueryBuilder associated with current Query | 
| QueryStore | [IQueryStore](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/iquerystore-interface) | Gets or sets the query store - an object which covers all saving/loading operations for queries. | 
| QueryTuner | `Action`&lt;[EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class)&gt; | Gets or sets the query tuner - a function which allows you to make some changes in the query after its loading. | 
| QueryTuners | `List`&lt;`Action`&lt;[EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class)&gt;&gt; | The list of additional query tuners (see [Korzh.EasyQuery.Services.EasyQueryOptions.AddQueryTuner(System.Action{Korzh.EasyQuery.Services.EasyQueryManager})](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class)).  They are called after [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuner](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class), in the order of registration, before the query statement is built. | 
| ResultSetOptions | [ResultSetOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/resultsetoptions-class) | The global settings for fetching data | 
| SaveNewQueryToStore | `bool` | Determines whether the manager should save a new query into the storage right after the creation. | 
| Settings | `Dictionary`&lt;`string`, `object`&gt; | Gets a dictionary which contains all the settings received from the client-side. | 
| UserId | `string` | Gets or sets the user ID.  This value is used to build the path to the folder where model and query files are stored.  By default it's App_Data/{UserId}/ and App_Data/{UserId}/Queries | 
| ValueListResolvers | `List`&lt;[IValueListResolver](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ivaluelistresolver-interface)&gt; | Gets the list of "value list" resolvers. | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddValueListResolver([IValueListResolver](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ivaluelistresolver-interface) valueListResolver) | `void` | Adds the value list resolver to the internal list of list resolvers  which will be used during GetList request processing | 
| ApplyBuilderOptions([IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) builder) | `void` | Applies the builder options. | 
| ApplyPreFetchTuners() | `void` | Applies all pre execute tuners | 
| ApplyQueryTuners() | `void` | Calls all tuners from the [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuners](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) list. | 
| BuildQuery([QueryBuilderOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/querybuilderoptions-class) options = <span style='color: blue'>null</span>) | [IQueryStatement](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerystatement-interface) | Builds a [Korzh.EasyQuery.IQueryStatement](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerystatement-interface) object by the [Korzh.EasyQuery.Services.EasyQueryManager.Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) and returns the built statement. | 
| BuildQueryStatement([IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) builder) | [IQueryStatement](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerystatement-interface) | Builds the query statement using the specified query builder. | 
| CheckModel() | `void` | Checks if the current Model is not null and throws an exception otherwise. | 
| CheckQuery() | `void` | Checks if the current Query is not null and throws an exception otherwise. | 
| ConfigureBuilder([IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) builder) | `void` | Configures the query builder according to the current settings. | 
| CreateModelCore(`string` modelId = <span style='color: blue'>null</span>) | [DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) | Creates the new DataModel object | 
| CreateQuery() | [Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) | Creates and initializes a new Query object. | 
| CreateQueryAsync(`string` modelId = <span style='color: blue'>null</span>, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class)&gt; | Creates new Query object. | 
| CreateQueryBuilderCore() | [IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) | Creates an instance of [Korzh.EasyQuery.IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) | 
| CreateQueryCore() | [Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) | Creates a new Query object. | 
| Dispose(`bool` disposing) | `void` | Releases unmanaged and - optionally - managed resources. | 
| Dispose() | `void` | Releases unmanaged and - optionally - managed resources. | 
| ExportResultSetAsync([IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface) data, `string` format, `Stream` stream, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Executes the query and exports the result to a specified format.  To run this operation we need to register an appropriate exporter first. | 
| FetchDataAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface)&gt; | Executes the query and returns an object which implements IEqResultSet interface. | 
| FetchDataCoreAsync(`CancellationToken` ct) | `Task`&lt;[IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface)&gt; | The actual implementation of [Korzh.EasyQuery.Services.EasyQueryManager.FetchDataAsync(System.Threading.CancellationToken)](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) function.  This method is overridden in EasyQueryManager descendants like EasyQueryManagerSql or EasyQueryManagerLinq. | 
| FetchDataForExportAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface)&gt; | Executes the query and returns a IEqResultSet object prepared for the export. | 
| GenerateQueryId(`string` name) | `string` | Generates the query identifier. | 
| GetContentTypeByExportFormat(`string` format) | `string` | Gets the content type by export format. | 
| GetDataExportSettings(`string` format) | [IDataExportSettings](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexportsettings-interface) | Gets the data export settings. | 
| GetDataExportTuners() | `IEnumerable`&lt;[IDataExportTuner](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/idataexporttuner-interface)&gt; |  | 
| GetExportedFileName(`string` format) | `string` | Gets the name of the exported file for the given format. | 
| GetFileExtensionByExportFormat(`string` format) | `string` | Gets the content type by export format. | 
| GetListCoreAsync([ListRequestOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listrequestoptions-class) options, `CancellationToken` ct) | `Task`&lt;`IEnumerable`&lt;[ListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listitem-class)&gt;&gt; | The basic implementation of GetList action handler. Can be overridden in the derived classes. | 
| GetModelAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class)&gt; | Gets the DbModel object by ID. | 
| GetQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;[Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class)&gt; | Gets the Query object by name. | 
| GetQueryFileExt(`string` fileFormat) | `string` | uery  Gets the extension of the query file for specified file format (json or xml). | 
| GetQueryFileName(`string` fileFormat) | `string` | Gets the name of the query file for the given file format (XML or JSON). | 
| GetQueryListAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`IEnumerable`&lt;[QueryListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/querylistitem-class)&gt;&gt; | Gets the list of available queries. | 
| GetQueryListCoreAsync(`string` modelId, `CancellationToken` ct) | `Task`&lt;`IEnumerable`&lt;[QueryListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/querylistitem-class)&gt;&gt; | Basic implementation of [Korzh.EasyQuery.Services.EasyQueryManager.GetQueryListAsync(System.String,System.Threading.CancellationToken)](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) method.  This method just calls corresponding function of the QueryStore. Can be overriden in derived classes. | 
| GetValidFileName(`string` fileName) | `string` | Gets the valid file name based on the string value passed in the parameter. | 
| GetValueFromCache(`string` key) | `string` | Gets some string value from session by its key. | 
| GetValueListAsync(`string` modelId, `string` editorId, `IDictionary`&lt;`string`, `string`&gt; options = <span style='color: blue'>null</span>, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`IEnumerable`&lt;[ListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listitem-class)&gt;&gt; | Returns custom list of values by editorId. This method is usually called by GetList action of EasyQueryController. | 
| InitQueryAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Initializes the new query and saves it to the storage (if SaveNewQueryToStore is turned on). | 
| InitQueryCoreAsync(`CancellationToken` ct) | `Task` | Initializes the new query. Does nothing in the base class. Can be overriden in the derived classes. | 
| JsonToListRequestOptions(`string` optionsJson) | [ListRequestOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listrequestoptions-class) | Converts JSON to ListRequestOptions | 
| LoadModelAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Loads model by its ID. | 
| LoadModelFromCacheAsync(`string` modelId, `CancellationToken` ct) | `Task`&lt;`bool`&gt; | Loads DataModel from cache by ID (name) | 
| LoadQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Loads the query by its ID: from the cache (if [Korzh.EasyQuery.Services.EasyQueryOptions.StoreQueryInCache](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) is on)  or from the query store, then applies the query tuners to it.  The tuners run on each load, the one from the cache included: the cache keeps the query  as it was before tuning, and the tuners' extra conditions (for example, the ones that restrict the data  by the current user) are never stored there. | 
| LoadQueryFromCacheAsync(`string` queryId, `CancellationToken` ct) | `Task`&lt;`bool`&gt; | Loads Query from cache by ID | 
| QueryUpdated() | `void` | Saves the updated query in cache, then calls [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuner](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) and all [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuners](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class).  See [Korzh.EasyQuery.Services.EasyQueryManager.QueryUpdatedAsync](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class). | 
| QueryUpdatedAsync() | `Task` | Call it when the query has been loaded or changed (and not tuned yet).  Saves the query in cache (if [Korzh.EasyQuery.Services.EasyQueryOptions.StoreQueryInCache](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryoptions-class) is on),  then calls [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuner](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) and all [Korzh.EasyQuery.Services.EasyQueryManager.QueryTuners](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class). | 
| ReadClientOptions(`JObject` clientOptions) | `void` |  | 
| ReadOneRequestPropertyAsync(`string` modelId, `JsonReader` reader, `string` propName, `CancellationToken` ct) | `Task` | Read one property from a request's JSON object. | 
| ReadRequestContentFromJsonAsync(`string` modelId, `JsonReader` reader, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Reads the content of the client-side request from a JsonReader object. | 
| ReadRequestContentFromTextReaderAsync(`string` modelId, `TextReader` reader, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Loads all request's data (like query, options, etc) from the text reader. | 
| RemoveQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`bool`&gt; | Removes the query. This method uses the functionality provided by the current query store. | 
| SaveModelInCacheAsync(`CancellationToken` ct) | `Task` | Saves model into cache | 
| SaveQueryInCacheAsync(`CancellationToken` ct) | `Task` | Saves query into cache.  The cache keeps the query as it was before the query tuners changed it  (see [Korzh.EasyQuery.Services.EasyQueryManager.QueryUpdatedAsync](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class)), so the tuners can be applied to it again on each request. | 
| SaveQueryToStoreAsync(`bool` createIfNotExist = True, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`bool`&gt; | Saves the current query to the query store. | 
| SaveValueInCache(`string` key, `string` value) | `void` | Stores some string value in cache. | 
| SyncQueryAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Synchronizes the query. | 
| SyncQueryCoreAsync(`CancellationToken` ct) | `Task` | Synchronizes the query. This is the default implementation which can be ovverride in derived classes. | 
| TryLoadModelAsync([DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task`&lt;`bool`&gt; | Attempts to asynchronously load a data model using the specified model identifier. | 
| TuneBuilder([IQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/iquerybuilder-interface) builder) | `void` | Allows to tune the formats of the query builder. The default implementation calls all builder tuners defined in _builderTuners list.  You can override this function in your sub-class to implement some custom behavior. | 


### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| RegisterExporter(`string` format, [IDataExporter](/easyquery/docs/api-reference/easydata-core/easydata-export-namespace/idataexporter-interface) exporter) | `void` | Registers ResultSet exporter for current format. |
