---
title: XRow class
slug: api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class
---

Base class for use in [Korzh.EasyQuery.Wpf.XPanel](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xpanel-class).
```csharp
public class Korzh.EasyQuery.Wpf.XRow
    : Control

```
Package: `Korzh.EasyQuery.Wpf` (targets: `net10.0-windows7.0`, `net461`, `net5.0-windows7.0`, `net6.0-windows7.0`, `net8.0-windows7.0`, `netcoreapp3.1`)

Assembly: `Korzh.EasyQuery.WPF.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| XRow([XPanel](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xpanel-class) panel) | `void` | Initializes a new instance of the zero-level [Korzh.EasyQuery.Wpf.XRow](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class) class. | 
| XRow([XPanel](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xpanel-class) panel, `int` level) | `void` | Initializes a new instance of the zero-level [Korzh.EasyQuery.Wpf.XRow](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| CheckBoxVisibility | `Visibility` | Get or sets the visibility of checkboxes | 
| Elements | [XElementList](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xelementlist-class) | Gets or sets the elements. | 
| Level | `int` | Gets or sets the level. | 
| Panel | [XPanel](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xpanel-class) | Reference to father XPanel | 


### Methods

| Name | Type | Description | 
| --- | --- | --- | 
| OnApplyTemplate() | `void` | When overridden in a derived class, is invoked whenever application code or internal processes call `System.Windows.FrameworkElement.ApplyTemplate`. | 


### Static Fields

| Name | Type | Description | 
| --- | --- | --- | 
| CheckBoxVisibilityProperty | `DependencyProperty` | Identifies the [Korzh.EasyQuery.Wpf.XRow.CheckBoxVisibility](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class) dependency property | 
| ElementsProperty | `DependencyProperty` | Identifies the [Korzh.EasyQuery.Wpf.XRow.Elements](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class) dependency property | 
| LevelProperty | `DependencyProperty` | Identifies the [Korzh.EasyQuery.Wpf.XRow.Level](/easyquery/docs/api-reference/korzh-easyquery-wpf/korzh-easyquery-wpf-namespace/xrow-class) dependency property |
