---
title: QueryFullTextSearchExtensions class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/queryfulltextsearchextensions-class
---

Exposes the extension methods which add full-text search conditions to a [Korzh.EasyQuery.Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) object.
```csharp
public static class Korzh.EasyQuery.QueryFullTextSearchExtensions

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Static Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddFullTextSearchConditions(<span style='color: blue'>this</span> [Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) query, `string` text, [DbFullTextSearchOptions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) options = <span style='color: blue'>null</span>) | [Condition](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/condition-class) | Adds the conditions which represent a full-text search over the query's data to the query.  The result is a group of conditions (linked with OR) with one "ContainsIgnoreCase" condition  (or "Contains" if [Korzh.EasyQuery.DbFullTextSearchOptions.IgnoreCase](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) is turned off)  for each text attribute in the search scope (plus a "ContainsAsText" condition for each  date/time or numeric attribute if those are turned on in the options).  The `` parameter may contain several search terms separated by "||".  <para>  The search scope is defined by the query itself:  <list type="number"><item>if the query has result columns - we search in those columns only;</item><item>if it has no columns - we search in all the entities used in the query (in its conditions);</item><item>if the query is empty - we search in the default entities defined by  [Korzh.EasyQuery.DbFullTextSearchOptions.Entities](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) and  [Korzh.EasyQuery.DbFullTextSearchOptions.IncludeRootEntity](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) (the data filtering scenario).</item></list></para> |
