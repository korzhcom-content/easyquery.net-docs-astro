---
title: DbContextModelExtractorOptions class
slug: >-
  api-reference/korzh-easyquery-entityframework6/korzh-easyquery-entityframework-namespace/dbcontextmodelextractoroptions-class
---

Contains different options for [Korzh.EasyQuery.EntityFramework.DbContextModelExtractor](/easyquery/docs/api-reference/korzh-easyquery-entityframework6/korzh-easyquery-entityframework-namespace/dbcontextmodelextractor-class)
```csharp
public class Korzh.EasyQuery.EntityFramework.DbContextModelExtractorOptions

```
Package: `Korzh.EasyQuery.EntityFramework6` (targets: `net461`)

Assembly: `Korzh.EasyQuery.EntityFramework6.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DbContextModelExtractorOptions() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Filters | `IReadOnlyList`&lt;`Func`&lt;`IEntityMap`, `bool`&gt;&gt; | The Filtes | 
| HidePrimaryKeys | `bool` | Gets or sets a value indicating whether we need to hide primary key fields in the data model. | 
| SplitTablesOnMultiReference | `bool` | Split one table on two (or more) if there are multi-references between two tables | 
| SqlFormats | [SqlFormats](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/sqlformats-class) | Gets or sets the SQL formats. | 
| TablePerHierarchy | `bool` | If true, add one table for each entity derived from one abstract type | 
| UseOuterJoins | `bool` | If <c>true</c> (default value) the model extractor will automatically create  LEFT OUTER joins if the FK in the second table is nullable | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddFilter(`Func`&lt;`IEntityMap`, `bool`&gt; filter) | `void` | Adds a filter, which will be used during model loading from <see cref="!:DbContext" /> | 
| OnTableAdded(`Action`&lt;[Table](/easyquery/docs/api-reference/korzh-easyquery-db/korzh-easyquery-db-namespace/table-class)&gt; tableAddedCallback) | `void` |  |
