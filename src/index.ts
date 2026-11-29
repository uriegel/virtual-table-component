export {
    VirtualTable,
    type SortOptions,
    type SortCallback,
    type ColumnWidthChangeCallback
} from './components/VirtualTable.js'

export type {
    CreateRowItemEventDetail,
    MeasureRowItemEventDetail,
    RenderRowItemEventDetail,
    PositionChangedEventDetail,
    ProcessSelectedEventDetail    
} from './components/Events.js'

export type { Column } from './components/ColumnsHeader.js'

import { VirtualTable } from './components/VirtualTable.js'

declare global {
    interface HTMLElementTagNameMap {
        'virtual-table': VirtualTable<unknown>
    }
}