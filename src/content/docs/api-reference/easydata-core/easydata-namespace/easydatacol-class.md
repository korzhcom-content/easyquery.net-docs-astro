---
title: EasyDataCol class
slug: api-reference/easydata-core/easydata-namespace/easydatacol-class
---

```csharp
public class EasyData.EasyDataCol

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyDataCol([EasyDataColDesc](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacoldesc-class) desc) | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| DataType | [DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) | The type of data represented by the property. | 
| Description | `string` | The detailed column description. | 
| DisplayFormat | `string` | The display format for the property. | 
| GroupFooterColumnTemplate | `string` |  | 
| Id | `string` | Represents the internal column ID. | 
| Index | `int` | Represents the order number of this column among all columns in the result set. | 
| IsAggr | `bool` | Indicates whether this column is an aggregate one. | 
| Label | `string` | The label that is used for this column in UI. | 
| OrginAttrId | `string` | Represents the ID of the metadata attribute this column is based on. | 
| Style | [EasyDataColStyle](/easyquery/docs/api-reference/easydata-core/easydata-namespace/easydatacolstyle-class) | The style of the property to display in UI. | 
| Type | [DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) | The type of data represented by the property. |
