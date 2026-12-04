---
title: ColumnsPanel.ColumnsPanelViewOptions class
slug: >-
  api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-columnspanelviewoptions-class
---

Represents set of options which allows to control [Korzh.EasyQuery.WinForms.ColumnsPanel](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-class) appearance.
```csharp
public class Korzh.EasyQuery.WinForms.ColumnsPanel.ColumnsPanelViewOptions
    : XPanel.XViewOptions

```
Package: `Korzh.EasyQuery.WinForms` (targets: `net10.0-windows7.0`, `net461`, `net5.0-windows7.0`, `net6.0-windows7.0`, `net8.0-windows7.0`, `netcoreapp3.1`)

Assembly: `Korzh.EasyQuery.WinForms.dll`

### Constructors

| Name | Type | Description | 
| --- | --- | --- | 
| ColumnsPanelViewOptions([ColumnsPanel](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-class) parent) | `void` | Initializes a new instance of the [Korzh.EasyQuery.WinForms.ColumnsPanel.ColumnsPanelViewOptions](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-class) class. | 


### Properties

| Name | Type | Description | 
| --- | --- | --- | 
| AdditionRowColor | `Color` | Gets or sets the color of the addition row. | 
| AttrElementFormat | `string` | Gets or sets the format of attribute elements (the first column).  The default value ("{entity} {attr}") means that both the entity name and the name of the attribute are used.  Change it to just "{attr}" if you would like to show the attribute's name only. | 
| BackColor | `Color` | Gets or sets the background color for the [Korzh.EasyQuery.WinForms.ColumnsPanel](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-class). | 
| ParentPanel | [ColumnsPanel](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/columnspanel-class) | Gets the parent panel. | 
| SortEntities | [XSortOrder](/easyquery/docs/api-reference/korzh-easyquery-winforms/korzh-easyquery-winforms-namespace/xsortorder-enum) | Gets or sets the sort direction for the list of entities. | 
| TitleElementFormat | `string` | Gets or sets the format of column title elements (the second column).  The default value ("{entity} {attr}") means that both the entity name and the name of the attribute are used.  Change it to just "{attr}" if you would like to show the attribute's name only. |
