export interface CreateRowItemEventDetail {
    tr: HTMLTableRowElement | null
}

export interface MeasureRowItemEventDetail {
    tr: HTMLTableRowElement
}

export interface RenderRowItemEventDetail<T = unknown> {
    tr: HTMLTableRowElement
    item: T
}

export interface PositionChangedEventDetail {
    pos: number
}

export interface ProcessSelectedEventDetail {
    pos: number
}

declare global {
    interface HTMLElementEventMap {
        'create-rowitem': CustomEvent<CreateRowItemEventDetail>
        'measure-rowitem': CustomEvent<MeasureRowItemEventDetail>
        'render-rowitem': CustomEvent<RenderRowItemEventDetail>
        'position-changed': CustomEvent<PositionChangedEventDetail>
        'process-selected': CustomEvent<ProcessSelectedEventDetail>
    }
}