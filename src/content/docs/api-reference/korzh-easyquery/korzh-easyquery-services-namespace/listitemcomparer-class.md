---
title: ListItemComparer class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listitemcomparer-class
---

Represents the comparer for two ListItem objects  Implements the `System.Collections.Generic.IComparer'1`
```csharp
public class Korzh.EasyQuery.Services.ListItemComparer
    : IComparer<ListItem>

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ListItemComparer() | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Compare([ListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listitem-class) x, [ListItem](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/listitem-class) y) | `int` | Compares two items. Returns -1 if x.text &lt; y.text and 1 if x.text &gt; y.text.  0 if they are equal |
