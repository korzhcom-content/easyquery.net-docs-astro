---
title: EasyQueryJobService class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjobservice-class
---

```csharp
public class Korzh.EasyQuery.Services.EasyQueryJobService

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyQueryJobService() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Jobs | `ConcurrentDictionary`&lt;`string`, [EasyQueryJob](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjob-class)&gt; |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| GetJob(`string` requestId) | [EasyQueryJob](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjob-class) |  | 
| QueueJob([EasyQueryJob](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjob-class) job) | `string` |  |
