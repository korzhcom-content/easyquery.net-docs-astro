---
title: DbModelFullTextSearchExtensions class
slug: >-
  api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodelfulltextsearchextensions-class
---

Exposes the extension methods which allow to create a full-text search query (or SQL statement)  over the entities of a [Korzh.EasyQuery.Db.DbModel](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class).
```csharp
public static class Korzh.EasyQuery.Db.DbModelFullTextSearchExtensions

```
Package: `Korzh.EasyQuery.Db` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.Db.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| BuildFullTextSearchSql(<span style='color: blue'>this</span> [DbModel](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `string` text, [DbFullTextSearchOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) options = <span style='color: blue'>null</span>, `bool` useParams = False) | [SqlStatement](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlstatement-class) | Builds an SQL statement which represents a full-text search over the model's entities.  This is a shortcut for [Korzh.EasyQuery.Db.DbModelFullTextSearchExtensions.CreateFullTextSearchQuery(Korzh.EasyQuery.Db.DbModel,System.String,Korzh.EasyQuery.DbFullTextSearchOptions)](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodelfulltextsearchextensions-class) + [Korzh.EasyQuery.Db.SqlQueryBuilder](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlquerybuilder-class). | 
| CreateFullTextSearchQuery(<span style='color: blue'>this</span> [DbModel](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbmodel-class) model, `string` text, [DbFullTextSearchOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) options = <span style='color: blue'>null</span>) | [DbQuery](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/dbquery-class) | Creates a query which represents a full-text search over the model's entities.  The result query includes all "used in result" attributes of the processed entities as its columns  and a group of "Contains" conditions (linked with OR) for all text attributes of those entities.  The `` parameter may contain several search terms separated by "||". |
