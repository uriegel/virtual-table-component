# Virtual Table Component

A lightweight, virtualized HTML table Web Component written in TypeScript.

`virtual-table-component` displays large collections of data without creating a DOM element for every item. It creates only the rows currently visible and reuses them while scrolling.

The component is designed to give the application full control over the appearance and content of each row.

## Features

- Virtual scrolling for large data collections
- Generic TypeScript API (`VirtualTable<T>`)
- Custom HTML templates for table rows
- Application-controlled row rendering
- Configurable columns
- Optional subcolumns
- Sortable columns
- Resizable columns
- Right-aligned columns
- Keyboard navigation
- Custom scrollbar
- CSS customization
- ESM build with TypeScript declarations
- Standalone JavaScript bundle for environments without a module loader

## Installation

Install the package using npm:

```bash
npm install virtual-table-component
```

## Basic Usage

Import the component:

```typescript
import 'virtual-table-component'
import type { VirtualTable } from 'virtual-table-component'
```

Create a table:

```typescript
const table = document.createElement('virtual-table') as VirtualTable<FileItem>
document.body.appendChild(table)
```

Configure the columns:

```typescript
table.setColumns([
    { text: 'Name', sortable: true },
    { text: 'Date' },
    { text: 'Index', isRightAligned: true }
])
```

Provide the data:

```typescript
interface FileItem {
    name: string
    date: string
    index: number
}

table.setItems([
    { name: 'Documents', date: '2026-11-29', index: 0 },
    { name: 'readme.txt', date: '2026-11-28', index: 1 }
])
```

The component does not impose a particular row layout. The application defines how each item is displayed using an HTML template and event handlers.

## Creating and Rendering Rows

The application provides an HTML template for the table rows.

For example:

```html
<template id="item">
    <tr>
        <td>
            <img id="img">
            <span id="text"></span>
        </td>
        <td id="item2"></td>
        <td id="item3"></td>
    </tr>
</template>
```

The component uses three events to create and render rows.

### create-rowitem

This event is raised when a new row element is required.

The application creates a row from its template and assigns it to `evt.detail.tr`.

```typescript
table.addEventListener('create-rowitem', evt => {
    const template = document.getElementById('item') as HTMLTemplateElement
    const tr = template.content.cloneNode(true).firstElementChild as HTMLTableRowElement

    evt.detail.tr = tr
})
```

### measure-rowitem

This event is raised when the component measures the height of a row.

The application can initialize the row before it is measured.

```typescript
table.addEventListener('measure-rowitem', evt => {
    const tr = evt.detail.tr

    const text = tr.querySelector('#text')
    if (text)
        text.textContent = 'Measuring...'
})
```

### render-rowitem

This event is raised whenever a row is rendered with an item from the data collection.

The application updates the row contents using the supplied item.

```typescript
table.addEventListener('render-rowitem', evt => {
    const tr = evt.detail.tr
    const item = evt.detail.item as FileItem

    const img = tr.querySelector('#img') as HTMLImageElement
    const text = tr.querySelector('#text')
    const item2 = tr.querySelector('#item2')
    const item3 = tr.querySelector('#item3')

    img.src = `image/icon${item.index % 10}`

    if (text)
        text.textContent = item.name

    if (item2)
        item2.textContent = item.date

    if (item3)
        item3.textContent = String(item.index)
})
```

The application is responsible for the row's appearance and content. The component takes care of virtualization, scrolling and managing the visible rows.

## TypeScript

The component provides TypeScript declarations and a generic `VirtualTable<T>` class.

Define the data type used by the table:

```typescript
interface FileItem {
    name: string
    date: string
    index: number
}
```

Create a typed table:

```typescript
const table = document.createElement('virtual-table') as VirtualTable<FileItem>
```

The item-related methods are now typed:

```typescript
table.setItems([
    { name: 'Documents', date: '2026-11-29', index: 0 },
    { name: 'readme.txt', date: '2026-11-28', index: 1 }
])

const items = table.getItems()
```

The TypeScript compiler checks the supplied items and the returned item collection against `FileItem`.

## Events

The component provides the following custom events:

| Event | Detail | Description |
|---|---|---|
| `create-rowitem` | `tr` | A new row element must be created |
| `measure-rowitem` | `tr` | A row is being measured |
| `render-rowitem` | `tr`, `item` | A row is rendered with a data item |
| `position-changed` | `pos` | The current position has changed |
| `process-selected` | `pos` | An item has been selected for processing |

The event details are declared in TypeScript and exported by the package.

For `render-rowitem`, the item type is `unknown` in the global DOM event map because TypeScript cannot associate a global event declaration with a particular `VirtualTable<T>` instance. The application can cast it to the appropriate item type:

```typescript
table.addEventListener('render-rowitem', evt => {
    const item = evt.detail.item as FileItem
    console.log(item.name)
})
```

Events do not bubble. Register event handlers directly on the `virtual-table` element.

`position-changed` is raised when the current position changes.

`process-selected` is raised when the user presses Enter or double-clicks an item.

## Columns

Columns are configured using `setColumns()`.

The `Column` interface supports the following properties:

| Property | Type | Description |
|---|---|---|
| `text` | `string` | Column heading |
| `subColumn` | `string` | Optional second heading |
| `isRightAligned` | `boolean` | Right-align the column heading and cell contents |
| `sortable` | `boolean` | Allow sorting by clicking the column heading |

### Subcolumns

A column can have a second heading using the `subColumn` property.

```typescript
table.setColumns([
    { text: 'Name', sortable: true },
    { text: 'Date', subColumn: 'Time', sortable: true },
    { text: 'Size', isRightAligned: true }
])
```

For columns with subcolumns, clicking either heading area triggers sorting for that specific part.

### Sorting

Sorting is enabled individually for each column using `sortable: true`.

Register a callback using `setOnSort()`:

```typescript
table.setOnSort(options => {
    console.log(options.index)
    console.log(options.subColumn)
    console.log(options.descending)

    // Sort the application data here.
})
```

The callback receives a `SortOptions` object:

| Property | Type | Description |
|---|---|---|
| `index` | `number` | Index of the selected column |
| `subColumn` | `boolean` | `true` if the subcolumn was selected |
| `descending` | `boolean` | Sort direction |

The component indicates the current sort direction visually. The application is responsible for performing the actual sorting and updating the table data.

### Resizing Columns

Column widths can be changed by dragging the borders between column headings.

The component maintains the combined width of the two adjacent columns and enforces a minimum width of 15 pixels for each.

Register a callback using `setOnColumnWidthChange()`:

```typescript
table.setOnColumnWidthChange(widths => {
    console.log(widths)

    // Save the column widths if required.
})
```

The callback receives an array of column widths expressed as percentages.

Column widths can also be set programmatically:

```typescript
table.setColumnWidths([40, 35, 25])
```

## API

The `VirtualTable<T>` class provides the following public properties and methods:

| Member | Description |
|---|---|
| `currentPosition` | Gets or sets the current position |
| `offset` | Gets or sets the scroll offset |
| `setColumns(columns)` | Configures the columns |
| `setColumnWidths(widths)` | Sets the column widths |
| `setOnSort(callback)` | Registers the sorting callback |
| `setOnColumnWidthChange(callback)` | Registers the column-width-change callback |
| `setItems(items, dontResetPosition?)` | Sets the data collection |
| `getItems()` | Returns the data collection |
| `setPosition(newPos)` | Sets the current position |
| `getPosition()` | Returns the current position |
| `setStylesheet(cssUrl)` | Loads a stylesheet into the component's Shadow DOM |
| `refresh()` | Refreshes the displayed rows |

### setItems

The optional `dontResetPosition` parameter controls whether a `position-changed` event is raised when setting new items.

The current position and scroll offset are reset when calling this method.

### Sorting

The sorting callback receives a `SortOptions` object:

```typescript
interface SortOptions {
    index: number
    subColumn?: boolean
    descending: boolean
}
```

The application is responsible for performing the actual sorting of the data.

### Column Width Changes

The column-width-change callback receives an array containing the current column widths.

## Styling

The component uses CSS custom properties with the `--vtc-` prefix.

These properties allow the application to customize colors, font size, scrollbar appearance and other visual aspects.

An additional stylesheet can be loaded using:

```typescript
await table.setStylesheet('styles/table.css')
```

The stylesheet is appended to the component's Shadow DOM.

## Standalone Usage

The package also provides a standalone JavaScript bundle.

The bundle is available at:

```text
dist/standalone/virtual-table.js
```

It can be used in environments where npm modules are not available, for example in a WebView2 application.

Include the bundle directly:

```html
<script src="virtual-table.js"></script>
```

The script registers the `virtual-table` and `scroll-bar` custom elements.

## Building the Package

To build the package locally:

```bash
npm install
npm run build
```

The build produces:

- ESM JavaScript files
- TypeScript declaration files
- Source maps
- A standalone JavaScript bundle

The generated files are placed in the `dist` directory.