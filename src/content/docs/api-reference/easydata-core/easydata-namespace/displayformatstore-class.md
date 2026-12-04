---
title: DisplayFormatStore class
slug: api-reference/easydata-core/easydata-namespace/displayformatstore-class
---

```csharp
public class EasyData.DisplayFormatStore
    : IEnumerable<KeyValuePair<DataType, List<DisplayFormatDescriptor>>>, IEnumerable

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| DisplayFormatStore() | `void` |  | 
| DisplayFormatStore(`Dictionary`&lt;[DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum), `List`&lt;[DisplayFormatDescriptor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/displayformatdescriptor-class)&gt;&gt; dict) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| AddOrUpdate([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name, `string` format, `bool` isDefault = False) | [DisplayFormatDescriptor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/displayformatdescriptor-class) |  | 
| Clear() | `void` |  | 
| Delete([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name) | `void` |  | 
| GetDefault([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type) | [DisplayFormatDescriptor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/displayformatdescriptor-class) |  | 
| GetEnumerator() | `IEnumerator`&lt;`KeyValuePair`&lt;[DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum), `List`&lt;[DisplayFormatDescriptor](/easyquery/docs/api-reference/easydata-core/easydata-namespace/displayformatdescriptor-class)&gt;&gt;&gt; |  | 
| SetDefault([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name) | `void` |  | 
| TryGetFormat([DataType](/easyquery/docs/api-reference/easydata-core/easydata-namespace/datatype-enum) type, `string` name, `DisplayFormatDescriptor&` desc) | `bool` |  |
