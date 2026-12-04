---
title: EasyQueryApiHandler class
slug: >-
  api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class
---

This class contains the handlers for all kind of HTTP requests to EasyQuery API (like GetModel, GetQuery, etc).
```csharp
public class Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler

```
Package: `Korzh.EasyQuery.AspNetCore` (targets: `net10.0`, `net5.0`, `net6.0`, `net8.0`, `net9.0`, `netcoreapp3.1`, `netstandard2.0`)

Assembly: `Korzh.EasyQuery.AspNetCore.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyQueryApiHandler([EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) manager, `HttpContext` httpContext) | `void` | Initializes a new instance of the [Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler](/easyquery/docs/api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class) class. | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| HttpContext | `HttpContext` | The current HttpContext | 
| Manager | [EasyQueryManager](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyquerymanager-class) | An instance of EasyQueryManager that incapsulates all business logic of EasyQuery API | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| GetJSVersion() | `Version` | Gets the version of EasyQuery.JS library that has sent the request. | 
| HandleErrorResponseAsync(`int` statusCode, `string` message, `Func`&lt;`JsonWriter`, `CancellationToken`, `Task`&gt; writeContentAction = <span style='color: blue'>null</span>, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles exceptions that might occur inside any other EasyQuery API request handler.  If the writing to the response content has not started it returns a response with 400 code and the error message. | 
| HandleExceptionAsync(`Exception` ex, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles exceptions that might occur inside any other EasyQuery API request handler.  If the writing to the response content has not started it returns a response with 400 code and the error message. | 
| HandleExportGetResultAsync(`string` requestId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the ExportGetResult requests. | 
| HandleExportStartAsync(`string` modelId, `string` formatType, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the ExportStart requests. | 
| HandleExportStatusAsync(`string` requestId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` |  | 
| HandleExportTotalAsync(`string` modelId, `string` formatType, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the ExportResult requests. | 
| HandleFetchDataAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "FetchData" request.  This handler receives a query JSON in the request's body, builds a query (SQL or LINQ),  executes it and return the result set (again in JSON format). | 
| HandleGetLicenseKey2Async(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetLicenseKey" request as an asynchronous operation. | 
| HandleGetLicenseKeyAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetLicenseKey" request as an asynchronous operation. | 
| HandleGetModelAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetModel" request as an asynchronous operation. | 
| HandleGetQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetQuery" request and writes the response | 
| HandleGetQueryFileAsync(`string` modelId, `string` fileFormat, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles GetQueryFile request. | 
| HandleGetQueryListAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetQueryList" request and returns the list of saved queries for a particular model. | 
| HandleGetValueListAsync(`string` modelId, `string` editorId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "GetValueList" request.  Returns the list of values for a particular value editor. | 
| HandleNewQueryAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "NewQuery" request and returns a JSON representation of a new new empty query for a particular data model. | 
| HandlePutLicenseKeyAsync(`CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "PutLicenseKey" request as an asynchronous operation. | 
| HandleRemoveQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "RemoveQuery" request and remove the query with the specified ID from the storage. | 
| HandleSaveQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "SaveQuery" request for specified model and query.  The JSON representation of the query should be passed in the request's body. | 
| HandleSyncQueryAsync(`string` modelId, `string` queryId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles the "SyncQuery" request.  This action gets a JSON representation of the query in request's body and  passes it SyncQuery method of EasyQueryManager.  The manager can save the query and/or build it and return SQL statement (depending on options) | 
| HandleUploadQueryFileAsync(`string` modelId, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Handles UploadQueryFile request. | 
| LoadQueryFromFormFileAsync(`IFormFile` file, `CancellationToken` ct) | `Task` | Loads query from a form file. | 
| WriteErrorJsonResponseAsync(`HttpContext` context, `string` errorMessage, `Func`&lt;`JsonWriter`, `CancellationToken`, `Task`&gt; writeContentAction = <span style='color: blue'>null</span>, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Writes an ERROR response in JSON format.  This function actually calls [Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler.WriteJsonResponseAsync(Microsoft.AspNetCore.Http.HttpContext,System.String,System.Func{Newtonsoft.Json.JsonWriter,System.Threading.CancellationToken,System.Threading.Tasks.Task},System.Threading.CancellationToken)](/easyquery/docs/api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class) with "error" value for the "result" parameter.  It also writes a "message" property to the response object with the value passed in "errorMessage" parameter. | 
| WriteExportedDataAsync(`Stream` responseStream, `string` formatType, `CancellationToken` ct) | `Task` | Writes exported data to the response. | 
| WriteExtraContentAsync(`JsonWriter` writer, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Writes any extra content to the response body.  Does nothing but can be overridden in the descendants. | 
| WriteFetchDataResponseAsync(`JsonWriter` jsonWriter, [IEqResultSet](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/ieqresultset-interface) resultSet, `CancellationToken` ct) | `Task` | Writes the response for ExecuteQuery request to JsonWriter.  Can be overridden in derived classes to add extra data to the response. | 
| WriteGetModelResponseAsync(`JsonWriter` jsonWriter, [DataModel](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, `CancellationToken` ct) | `Task` | Writes the model's content to the JsonWriter.  Can be overridden in the derived classes to write some extra data to the response for GetModel request . | 
| WriteGetQueryResponseAsync(`JsonWriter` jsonWriter, [Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) query, `CancellationToken` ct) | `Task` | Being overridden in the derived classes this method allows to write some extra data to the response for GetQuery request . | 
| WriteJsonResponseAsync(`HttpContext` context, `string` result, `Func`&lt;`JsonWriter`, `CancellationToken`, `Task`&gt; writeContentAction, `CancellationToken` ct) | `Task` | Writes a response in JSON format.  This function creates a HttpResponseStreamWriter and invokes the callback function which actually does the job. | 
| WriteOkJsonResponseAsync(`HttpContext` context, `Func`&lt;`JsonWriter`, `CancellationToken`, `Task`&gt; writeContentAction, `CancellationToken` ct) | `Task` | Writes an OK response in JSON format.  This function actually calls [Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler.WriteJsonResponseAsync(Microsoft.AspNetCore.Http.HttpContext,System.String,System.Func{Newtonsoft.Json.JsonWriter,System.Threading.CancellationToken,System.Threading.Tasks.Task},System.Threading.CancellationToken)](/easyquery/docs/api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class) with "ok" value for the "result" parameter. | 
| WriteQueryStreamAsync(`HttpResponseStreamWriter` responseWriter, `string` fileFormat, `CancellationToken` ct) | `Task` | Write query into the response stream. | 
| WriteSyncQueryResponseAsync(`JsonWriter` jsonWriter, `bool` isAuthorized, `bool` querySaved, `CancellationToken` ct) | `Task` | Writes the response for SyncQuery request to JsonWriter.  Can be overridden in derived classes to add extra data to the response |
