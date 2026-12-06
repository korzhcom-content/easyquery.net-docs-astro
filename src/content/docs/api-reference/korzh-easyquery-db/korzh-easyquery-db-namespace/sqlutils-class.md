---
title: SqlUtils class
slug: api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlutils-class
---

```csharp
public static class Korzh.EasyQuery.Db.SqlUtils

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ComposeTableAlias([Table](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/table-class) tbl, [SqlFormats](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlformats-class) formats) | `string` |  | 
| ContainsAggregateFunctions(`string` sqlExpr) | `bool` | Determines whether the SQL expression contains at aggregate function. | 
| DataTypeToDbType([DataType](/easyquery-net/api-reference/easydata-core/easydata-namespace/datatype-enum) dt) | `DbType` | Converts DataType enum value to corresponding DbType | 
| EdmxTypeToDataType(`string` edmxType) | [DataType](/easyquery-net/api-reference/easydata-core/easydata-namespace/datatype-enum) | Converts type form EDMX file into `DataType` enumeration. | 
| ExcludeFieldsFromExpr([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `string` expr) | `List`&lt;`string`&gt; |  | 
| ExtractTablesByExpr([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `string` expr, [TableList](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/tablelist-class) tableList) | `void` |  | 
| HasSelectStatement(`string` sqlExpr) | `bool` | Determines whether the SQL expression contains a SELECT statement inside it. | 
| ReplaceTablesInExprWithAliases([DbModel](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `string` expr, [SqlFormats](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlformats-class) formats) | `string` |  | 
| SqlServerTypeToDataType(`string` sqlType) | [DataType](/easyquery-net/api-reference/easydata-core/easydata-namespace/datatype-enum) | Converts SQL Server data types to `DataType` enumeration. |
