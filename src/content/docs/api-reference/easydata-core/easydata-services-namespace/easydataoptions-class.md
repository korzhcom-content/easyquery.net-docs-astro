---
title: EasyDataOptions class
slug: api-reference/easydata-core/easydata-services-namespace/easydataoptions-class
---

```csharp
public class EasyData.Services.EasyDataOptions

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyDataOptions() | `void` | Initializes a new instance of the [EasyData.Services.EasyDataOptions](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easydataoptions-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Endpoint | `string` |  | 
| ManagerResolver | `EasyDataManagerResolver` |  | 
| MetaDataLoaderOptionsBuilder | `Action`&lt;`object`&gt; | Gets or sets the options builder for metadata loader.  This action will be called before metadata loader creation to adjust the options passed to it | 
| ModelTuner | `Action`&lt;[MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class)&gt; | Gets the model tuner - an action which is called after the model loading and allows to "tune" your model before sending it to the client-side. | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| RegisterFilter(`string` filterClass, `Type` filterType) | `void` | Registers filter | 
| RegisterFilter(`string` filterClass) | `void` | Registers filter | 
| ResolveFilter(`string` filterClass, [MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class) model) | [EasyFilter](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easyfilter-class) | Resolves filter by class for model | 
| UseManager(`EasyDataManagerResolver` managerResolver) | `void` | Defines the function which creates and returns an instance of EasyQuery manager.  The manager defines all basic operations with the models and queries: creating, loading, saving and query building itself. | 
| UseManager() | `void` | Defines the function which creates and returns an instance of EasyQuery manager.  The manager defines all basic operations with the models and queries: creating, loading, saving and query building itself. | 
| UseModelTuner(`Action`&lt;[MetaData](/easyquery/docs/api-reference/easydata-core/easydata-namespace/metadata-class)&gt; tuner) | `void` | Defines the model tuner. See more about the model tuner in [EasyData.Services.EasyDataOptions.ModelTuner](/easyquery/docs/api-reference/easydata-core/easydata-services-namespace/easydataoptions-class) property description |
