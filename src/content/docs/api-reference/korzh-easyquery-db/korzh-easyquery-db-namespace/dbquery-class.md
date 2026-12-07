---
title: DbQuery class
slug: api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbquery-class
---

Represents query for building SQL command
```csharp
public class Korzh.EasyQuery.Db.DbQuery
    : Query

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DbQuery([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model, [Query](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) parentQuery) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Db.DbQuery](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbquery-class) class. | 
| DbQuery([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model) | `void` | Initializes a new instance of the [Korzh.EasyQuery.Db.DbQuery](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbquery-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| ExtraTables | [TableList](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/tablelist-class) | Gets the list of "extra" tables (the tables which will be included into result query by user request). | 
| NoPathResolution | [NoPathResolution](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/nopathresolution-enum) | Get or set the type of reaction for the situation when two tables have no path between them | 
| Options | [SqlExtras](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlextras-class) | Gets the [Korzh.EasyQuery.Db.SqlExtras](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlextras-class) object which defines some extra clauses of generated query. | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| CheckModelObject([DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) model) | `void` | Checks if model object has appropriate type and raise exception if not | 
| CoreClear() | `void` | Clears all query content. Can be overriden in derived classes. | 
| CreateColumn(`IColumnDescriptor& modreq(System.Runtime.InteropServices.InAttribute)` desc) | [QueryColumn](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/querycolumn-class) | Creates a column by its descriptor | 
| CreateParentEntityAttrExpr([EntityAttr](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/entityattr-class) attr) | [EntityAttrExpr](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/entityattrexpr-class) | Creates the parent entity attribute expression. | 
| CreateQueryExpr() | [EqExpression](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/eqexpression-class) | Creates a sub-query expression. | 
| CreateSubQuery() | [Query](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) | Creates the subquery. | 
| GetParentQueryRootEntity() | [Entity](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/entity-class) | Gets the entities from parent query. | 
| GetUsedEntities() | `List`&lt;[Entity](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/entity-class)&gt; | Gets the list of used entities. | 
| GetUsedTables() | [TableList](/easyquery-net/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/tablelist-class) | Gets the used tables. | 
| LoadNode(`XmlReader` reader, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions) | `void` | Loads the root node. | 
| NewModel() | [DataModel](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class) | Creates a new model (an object of DataModel class or its descendant). | 
| ReadOnePropFromJsonAsync(`JsonReader` reader, `string` propName, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions, `CancellationToken` ct) | `Task` | Reads the property from JSON reader or skip unused (asynchronous way). | 
| SaveNodes(`XmlWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions) | `void` | Saves the root nodes. | 
| WritePropertiesToJsonAsync(`JsonWriter` writer, [BitOptions](/easyquery-net/api-reference/easydata-core/easydata-namespace/bitoptions-class) rwOptions, `CancellationToken` ct) | `Task` | Saves content of the query to JSON (asynchronous way). |
