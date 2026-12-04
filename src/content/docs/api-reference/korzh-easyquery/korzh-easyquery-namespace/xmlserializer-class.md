---
title: XmlSerializer class
slug: api-reference/korzh-easyquery/korzh-easyquery-namespace/xmlserializer-class
---

```csharp
public abstract class Korzh.EasyQuery.XmlSerializer

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| XmlSerializer() | `void` |  | 
| XmlSerializer([XmlSerializerFactory](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/xmlserializerfactory-class) factory) | `void` |  | 


### Fields

| Name | Type | Description | 
| --- | --- | --- | 
| Factory | [XmlSerializerFactory](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/xmlserializerfactory-class) |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| FormatVersion | `int` |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| LoadFromReader(`object` value, `XmlReader` reader) | `void` |  | 
| Reset() | `void` | Resets serializer to its initial state | 
| SaveToWriter(`object` value, `XmlWriter` writer) | `void` |  |
