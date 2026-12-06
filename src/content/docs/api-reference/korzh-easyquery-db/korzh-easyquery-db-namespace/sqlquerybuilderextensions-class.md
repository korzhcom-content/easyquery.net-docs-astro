---
title: SqlQueryBuilderExtensions class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlquerybuilderextensions-class
---

Contains several extension method used in SqlQueryBulder (and, possibly, other query builders as well)
```csharp
public static class Korzh.EasyQuery.Db.SqlQueryBuilderExtensions

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| CheckIfFloatNumber(<span style='color: blue'>this</span> `string` value) | `void` |  | 
| CheckIfIntegerNumber(<span style='color: blue'>this</span> `string` value) | `void` |  | 
| CheckIfMoney(<span style='color: blue'>this</span> `string` value) | `void` |  | 
| CollectUsedTables(<span style='color: blue'>this</span> [Condition](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/condition-class) condition, [TableList](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/tablelist-class) usedTables) | `void` | Collects the tables used by this condition and adds them to the list passed in usedTables parameter | 
| ExtractUsedTables(<span style='color: blue'>this</span> [EqExpression](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) expr, [TableList](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/tablelist-class) tables) | `void` | Add the tables used in this expression into the list. | 
| GetSqlExpr(<span style='color: blue'>this</span> [EqExpression](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) expr, [SqlFormats](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlformats-class) formats, [SqlExtras](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlextras-class) extras = <span style='color: blue'>null</span>) | `string` | Gets the SQL expression of the [Korzh.EasyQuery.EqExpression](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) object. |
