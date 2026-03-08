export interface CellData {
  value: string
}

export interface DocumentData {
  title: string
  cells: Record<string, CellData>
}