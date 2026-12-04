---
title: FileValueEditor class
slug: api-reference/easydata-core/easydata-namespace/filevalueeditor-class
---

```csharp
public class EasyData.FileValueEditor
    : ValueEditor

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| FileValueEditor() | `void` |  | 
| FileValueEditor(`string` editorId) | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Accept | `string` |  | 
| DefaultText | `string` |  | 
| DefaultValue | `string` |  | 
| Tag | `string` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ReadOnePropFromJsonAsync(`JsonReader` reader, `string` propName, `CancellationToken` ct) | `Task` | Reads one editor's property from JSON (asynchronous way). | 
| WritePropertiesToJsonAsync(`JsonWriter` writer, [BitOptions](/easyquery/docs/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions, `CancellationToken` ct) | `Task` | Writes the content of the custom value editor to JSON (asynchronous way). |
