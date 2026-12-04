---
title: EasyQueryJob class
slug: >-
  api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjob-class
---

```csharp
public abstract class Korzh.EasyQuery.Services.EasyQueryJob

```
Package: `Korzh.EasyQuery` (targets: `netstandard2.0`)

Assembly: `Korzh.EasyQuery.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| EasyQueryJob() | `void` |  | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| Error | `Exception` |  | 
| Id | `string` |  | 
| IsCompleted | `bool` |  | 
| Progress | `long` |  | 
| Status | [EasyQueryJobStatus](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-services-namespace/easyqueryjobstatus-enum) |  | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| ExecuteAsync(`IServiceProvider` services) | `Task` |  | 
| ExecuteCoreAsync(`IServiceProvider` services) | `Task` |  |
