---
title: SequenceFormatter class
slug: api-reference/easydata-core/easydata-namespace/sequenceformatter-class
---

```csharp
public class EasyData.SequenceFormatter
    : IFormatProvider, ICustomFormatter

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| SequenceFormatter(`string` format) | `void` |  | 
| SequenceFormatter(`string` format, `CultureInfo` culture) | `void` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| Format(`string` fmt, `object` arg, `IFormatProvider` formatProvider) | `string` |  | 
| GetFormat(`Type` formatType) | `object` |  |
