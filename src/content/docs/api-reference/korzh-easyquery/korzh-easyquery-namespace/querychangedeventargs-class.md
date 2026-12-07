---
title: QueryChangedEventArgs class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-namespace/querychangedeventargs-class
---

```csharp
public class Korzh.EasyQuery.QueryChangedEventArgs
    : EventArgs

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| QueryChangedEventArgs() | `void` |  | 
| QueryChangedEventArgs([QueryChangePart](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/querychangepart-enum) part, [ChangeType](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/changetype-enum) action, `object` data = <span style='color: blue'>null</span>) | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Action | [ChangeType](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/changetype-enum) |  | 
| Data | `object` |  | 
| Part | [QueryChangePart](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/querychangepart-enum) |  | 


### Static Fields

| Name | Type | Description | 
| --- | --- | --- | 
| Default | [QueryChangedEventArgs](/easyquery-net/api-reference/korzh-easyquery/korzh-easyquery-namespace/querychangedeventargs-class) |  |
