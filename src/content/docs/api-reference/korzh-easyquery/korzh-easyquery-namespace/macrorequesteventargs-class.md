---
title: MacroRequestEventArgs class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/macrorequesteventargs-class
---

Provides data for [Korzh.EasyQuery.DataModel.MacroRequest](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) event
```csharp
public class Korzh.EasyQuery.MacroRequestEventArgs

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| MacroRequestEventArgs([IMacroValue](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/imacrovalue-interface) val) | `void` | Initializes a new instance of the [Korzh.EasyQuery.MacroRequestEventArgs](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/macrorequesteventargs-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| DataType | [DataType](/easyquery-net/api-reference/easydata-core/easydata-namespace/datatype-enum) | Macro data type | 
| MacroId | `string` | Macro ID | 
| Value | `string` | Value of this macro |
