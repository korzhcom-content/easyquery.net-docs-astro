---
title: DbFullTextSearchOptions class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class
---

Contains options for the model-based full-text search  (see [Korzh.EasyQuery.QueryFullTextSearchExtensions.AddFullTextSearchConditions(Korzh.EasyQuery.Query,System.String,Korzh.EasyQuery.DbFullTextSearchOptions)](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/queryfulltextsearchextensions-class)).
```csharp
public class Korzh.EasyQuery.DbFullTextSearchOptions

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DbFullTextSearchOptions() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Entities | `IList`&lt;`string`&gt; | Gets or sets the default list of the entities (by their names) to search in.  If this list is empty - all entities of the model will be processed.  <para>  This list is used only when the search scope cannot be taken from the query itself,  i.e. when the query has neither columns nor conditions (the data filtering scenario).  See [Korzh.EasyQuery.QueryFullTextSearchExtensions.AddFullTextSearchConditions(Korzh.EasyQuery.Query,System.String,Korzh.EasyQuery.DbFullTextSearchOptions)](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/queryfulltextsearchextensions-class)  for the description of the search scope.  </para><para>  Note: it can contain the names of the sub-entities only.  The attributes of the root entity are managed by [Korzh.EasyQuery.DbFullTextSearchOptions.IncludeRootEntity](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) property.  </para> | 
| IgnoreCase | `bool` | If set to <c>true</c> (the default value) - the text attributes are searched regardless of the letter case:  both the attribute's value and the search term are compared in lower case  (via the "ContainsIgnoreCase" operator, see [Korzh.EasyQuery.DataModel.AddUpdateContainsIgnoreCaseOperator](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/datamodel-class)).  Otherwise, the regular "Contains" operator is used, and whether it's case-sensitive depends on the database  (e.g. on the column's collation in SQL Server; PostgreSQL and SQLite compare case-sensitively).  <para>  The lower-casing is done by the database, so it's as good as the database's LOWER function  (SQLite's one, for example, folds the ASCII letters only).  The date/time and numeric attributes (see [Korzh.EasyQuery.DbFullTextSearchOptions.IncludeDateTimeFields](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) and [Korzh.EasyQuery.DbFullTextSearchOptions.IncludeNumericFields](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class))  are not affected: they are matched by their string representation as is.  </para> | 
| IncludeDateTimeFields | `bool` | If set to <c>true</c> - the date/time attributes are included into the search as well.  Their values are converted to their string representations before the comparison,  so the search text is matched against the textual form of the date (e.g. "2018-09").  <para>  The way of the conversion depends on the type of the database.  For SQL queries it's defined by the "CastToString" function in <c>SqlFormats.SqlFunctions</c>.  </para> | 
| IncludeNumericFields | `bool` | If set to <c>true</c> - the numeric attributes (integers, floats, currency)  are included into the search as well.  Their values are converted to their string representations before the comparison,  so the search text is matched against the textual form of the number (e.g. "10248" or "22.98").  <para>  The way of the conversion depends on the type of the database.  For SQL queries it's defined by the "CastToString" function in <c>SqlFormats.SqlFunctions</c>.  Note that the exact string representation of a number is up to the database:  the number of decimal places, the decimal separator and the scientific notation  for the floating-point values may differ from what the end-user sees in the result grid.  </para><para>  The numeric attributes are searched only for those search terms which contain at least one digit.  A term like "London" cannot match the string representation of a number,  so there is no point in adding a cast-to-text comparison for it to the query.  </para> | 
| IncludeRootEntity | `bool` | If set to <c>true</c> (the default value) - the attributes of the root entity are processed as well.  Like [Korzh.EasyQuery.DbFullTextSearchOptions.Entities](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class), it takes effect only when the query has neither columns nor conditions.  <para>  The root entity is not a part of [Korzh.EasyQuery.DbFullTextSearchOptions.Entities](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/dbfulltextsearchoptions-class) list since it has no name.  For the models built over one main entity (e.g. by <c>UseEntity&lt;Order&gt;()</c>)  the attributes of that entity are exactly the attributes of the root one.  </para> | 
| IsDescendingOrder | `bool` | If set to <c>true</c> then we use descending order. | 
| OrderBy | `string` | The ID of the entity attribute to order the result list by. | 
| UseExtraConditions | `bool` | If set to <c>true</c> (the default value) - the search conditions are added to  the [Korzh.EasyQuery.Query.ExtraConditions](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) group (invisible for end-users but included into the result SQL).  Otherwise, the conditions are added to the [Korzh.EasyQuery.Query.Root](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class) group. |
