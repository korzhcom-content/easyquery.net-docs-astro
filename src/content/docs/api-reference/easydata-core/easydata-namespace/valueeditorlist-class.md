---
title: ValueEditorList class
slug: api-reference/easydata-core/easydata-namespace/valueeditorlist-class
---

Represents list of value editors
```csharp
public class EasyData.ValueEditorList
    : Collection<ValueEditor>

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ValueEditorList() | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ClearItems() | `void` |  | 
| FindById(`string` editorId) | [ValueEditor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/valueeditor-class) | Finds the valueeditor by ID. | 
| IndexById(`string` editorId) | `int` | Find valueeditor index by ID. | 
| InsertItem(`int` index, [ValueEditor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/valueeditor-class) item) | `void` |  | 
| ReadFromJsonAsync(`JsonReader` reader, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Reads the list of value editors from JSON (asynchronous way). | 
| RemoveItem(`int` index) | `void` |  | 
| WriteToJsonAsync(`JsonWriter` writer, [BitOptions](/easyquery/docs/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions, `bool` includeDefaults = False, `CancellationToken` ct = <span style='color: blue'>null</span>) | `Task` | Writes the list of the value editors to JSON (asynchronous way). |
