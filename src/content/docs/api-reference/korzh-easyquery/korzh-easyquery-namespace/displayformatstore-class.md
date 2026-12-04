---
title: DisplayFormatStore class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/displayformatstore-class
---

```csharp
public class Korzh.EasyQuery.DisplayFormatStore
    : IEnumerable<KeyValuePair<DataType, List<DisplayFormatDescriptor>>>, IEnumerable

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DisplayFormatStore() | `void` |  | 
| DisplayFormatStore(`Dictionary`&lt;[DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum), `List`&lt;[DisplayFormatDescriptor](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/displayformatdescriptor-class)&gt;&gt; dict) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddOrUpdate([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name, `string` format) | [DisplayFormatDescriptor](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/displayformatdescriptor-class) |  | 
| Clear() | `void` |  | 
| Delete([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name) | `void` |  | 
| GetDefault([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type) | [DisplayFormatDescriptor](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/displayformatdescriptor-class) |  | 
| GetEnumerator() | `IEnumerator`&lt;`KeyValuePair`&lt;[DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum), `List`&lt;[DisplayFormatDescriptor](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/displayformatdescriptor-class)&gt;&gt;&gt; |  | 
| SetDefault([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name) | `void` |  | 
| TryGetFormat([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name, `DisplayFormatDescriptor&` desc) | `bool` |  |
