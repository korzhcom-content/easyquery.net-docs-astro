---
title: IColumnDescriptor interface
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/icolumndescriptor-interface
---

Contains descriptor for creating column.
```csharp
public interface Korzh.EasyQuery.IColumnDescriptor

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| AttrId | `string` | The attribute id. | 
| Caption | `string` | The caption. | 
| Expr | [EqExpression](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) | The expression | 
| FuncId | `string` | The aggregate function Id | 
| IsHidden | `bool` | If <c>true</c> the column should be hidden (not visible in the result set). | 
| Sorting | [SortDirection](/easyquery/docs/api-reference/easydata-core/easydata-namespace/sortdirection-enum) | The sort direction. |
