import type { MeasurementUnitDto } from 'entities/measurement-unit/model/types'
import type { WorkTypeDto } from 'entities/work-type/model/types'

export type SortOrder = 'asc' | 'desc'

export type WorkLogEntryDto = {
  id: number
  workDate: string
  workTypeId: number
  measurementUnitId: number
  volume: string
  workerName: string
  createdAt: string
  updatedAt: string
  workType: WorkTypeDto
  measurementUnit: MeasurementUnitDto
}

export type WorkLogEntryFormValues = {
  workDate: string
  workTypeId: number
  measurementUnitId: number
  volume: string
  workerName: string
}

export type WorkLogEntryFilters = {
  dateFrom: string
  dateTo: string
  sortOrder: SortOrder
}

export type WorkLogEntryPayload = {
  workDate: string
  workTypeId: number
  measurementUnitId: number
  volume: string
  workerName: string
}
