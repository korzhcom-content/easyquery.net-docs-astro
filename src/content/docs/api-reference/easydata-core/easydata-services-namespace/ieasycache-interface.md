---
title: IEasyCache interface
slug: api-reference/easydata-core/easydata-services-namespace/ieasycache-interface
---

Represents a general caching service
```csharp
public interface EasyData.Services.IEasyCache

```
Package: `EasyData.Core` (targets: `net10.0`, `net11.0`, `net6.0`, `net8.0`, `netstandard2.0`)

Assembly: `EasyData.Core.dll`

### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| GetValue(`string` key) | `string` | Gets the value associated with this key if present. | 
| PutValue(`string` key, `string` value) | `void` | Puts the key:value pair to the cache |
