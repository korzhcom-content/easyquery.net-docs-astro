---
title: ColumnDescriptor struct
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/columndescriptor-struct
---

Contains descriptor for creating column.
```csharp
public struct Korzh.EasyQuery.ColumnDescriptor
    : IColumnDescriptor

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ColumnDescriptor([EqExpression](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) expr, `string` caption = <span style='color: blue'>null</span>) | `void` | Creates an instance of <see cref="T:Korzh.EasyQuery.ColumnDescriptor"></see> | 
| ColumnDescriptor(`string` attrId, `string` funcId = <span style='color: blue'>null</span>, [SortDirection](/easyquery/docs/api-reference/easydata-core/easydata-namespace/sortdirection-enum) sorting = 0) | `void` | Creates an instance of <see cref="T:Korzh.EasyQuery.ColumnDescriptor"></see> | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| AttrId | `string` | The attribute ID. | 
| Caption | `string` | The caption. | 
| Expr | [EqExpression](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) | The expression | 
| FuncId | `string` | The aggregate function Id | 
| IsHidden | `bool` | If <c>true</c> the column should be hidden (not visible in the result set). | 
| Sorting | [SortDirection](/easyquery/docs/api-reference/easydata-core/easydata-namespace/sortdirection-enum) | The sort direction. | 


### Static Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Empty | [ColumnDescriptor](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/columndescriptor-struct) | Gets the default empty column descriptor |
