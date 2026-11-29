import 'virtual-table-component'
import { VirtualTable } from 'virtual-table-component'

interface FileItem {
    name: string
    size: number
}

const table = document.createElement('virtual-table') as VirtualTable<FileItem>
table.setItems([
    { name: 'test.txt', size: 123 }
])
table.setColumns([])
table.setPosition(10)

const items = table.getItems()

table.addEventListener("render-rowitem", evt => {
    const item = evt.detail.item as FileItem
    console.log(item.name)
})

table.addEventListener("position-changed", evt => {
    const number = evt.detail.pos
})

table.addEventListener("process-selected", evt => {
    const n = evt.detail.pos
})

const name: string = items[0].name
const size: number = items[0].size

document.body.appendChild(table)
